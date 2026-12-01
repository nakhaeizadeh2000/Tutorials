import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, rmdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { performance } from "node:perf_hooks";
import { fixtureAdapter, openHarness, packets } from "./harness.mjs";

const staff = { id: "staff", role: "analyst", tenant: "docs" };
const owner = { id: "owner", role: "owner", tenant: "docs" };
const oracle = new Map([
  ["routine", ["awaiting-approval", "launch-pilot"]],
  ["conflict", ["awaiting-approval", "postpone"]],
  ["missing", ["unresolved", "unresolved"]],
  ["publicConflict", ["awaiting-approval", "postpone"]],
]);

async function compare(harness) {
  const report = [];
  for (const topology of ["single", "fixed", "adaptive"]) {
    const before = performance.now();
    const counts = { topology, accepted: 0, total: oracle.size, spend: 0, reviews: 0 };
    let packetIndex = 0;
    for (const [packetId, [expectedState, expectedMemo]] of oracle) {
      const id = topology + "-" + packetIndex++;
      assert(harness.submit(staff, { id, packetId, topology, budget: 4 }));
      let run = await harness.advance(staff, id);
      if (run.state === "queued") run = await harness.advance(staff, id);
      if (run.state === expectedState && run.memo?.decision === expectedMemo) counts.accepted++;
      counts.spend += run.spent;
      counts.reviews += run.events.filter((event) => event.kind === "started" && event.stage === "review").length;
    }
    report.push({ ...counts, localMs: Math.round((performance.now() - before) * 100) / 100,
      costPerAccepted: counts.spend / counts.accepted });
  }
  assert.deepEqual(report.map((x) => x.accepted), [2, 4, 4]);
  assert.deepEqual(report.map((x) => x.spend), [4, 12, 8]);
  assert.deepEqual(report.map((x) => x.reviews), [0, 4, 2]);
  return report;
}

async function drill(path) {
  let now = 100;
  const harness = openHarness(path, { clock: () => now, timeoutMs: 20 });
  const put = (id, packetId = "routine", budget = 4) =>
    harness.submit(staff, { id, packetId, topology: "adaptive", budget });
  try {
    console.table(await compare(harness));

    put("worker-loss");
    const child = spawnSync(process.execPath, [fileURLToPath(import.meta.url), "--claim-and-exit", path],
      { encoding: "utf8", timeout: 5000 });
    if (child.error) throw child.error;
    assert.equal(child.status, 9, child.stderr);
    const expired = JSON.parse(child.stdout);
    assert.equal(harness.recover(staff, expired.id), false);
    now = 1200;
    assert.equal(harness.recover(staff, expired.id), true);
    const replacement = harness.claim(staff, expired.id);
    assert(replacement);
    const lateMemo = await fixtureAdapter({ stage: "draft", packet: packets.routine, route: { provider: "openai" } });
    assert.equal(harness.acceptResult(expired, lateMemo), false);
    assert.equal(await harness.execute(replacement), true);
    const recovered = harness.get(staff, expired.id);
    assert.equal(recovered.spent, 2);
    assert.equal(recovered.state, "awaiting-approval");
    assert.equal(recovered.events.filter(({ kind }) => kind === "worker-lease-expired").length, 1);

    put("provider-timeout");
    assert(await harness.execute(harness.claim(staff, "provider-timeout"), "timeout"));
    assert.equal(harness.get(staff, "provider-timeout").events.at(-1).kind, "model-timeout");

    put("cancelled");
    const cancelled = harness.claim(staff, "cancelled");
    assert.equal(harness.cancel(staff, cancelled.id), true);
    assert.equal(harness.acceptResult(cancelled, lateMemo), false);
    assert.equal(harness.get(staff, cancelled.id).state, "cancelled");

    put("spent", "conflict", 1);
    await harness.advance(staff, "spent");
    const spent = await harness.advance(staff, "spent");
    assert.equal(spent.state, "budget");
    assert.equal(spent.spent, 1);
    assert.equal(spent.events.filter(({ kind }) => kind === "started").length, 1);

    assert.equal(harness.approve({ ...owner, tenant: "other" }, recovered.id, recovered.revision, "internal-fixture"), null);
    assert.equal(harness.approve(owner, recovered.id, recovered.revision - 1, "internal-fixture"), null);
    assert.equal(harness.approve(owner, recovered.id, recovered.revision, "external-fixture"), null);
    assert.equal(harness.get(staff, recovered.id).publication, undefined);
    console.log("Worker loss, provider timeout, late result, budget and invalid approvals passed");
  } finally {
    harness.close();
  }
}

if (process.argv[2] === "--claim-and-exit") {
  const harness = openHarness(process.argv[3], { clock: () => 100, timeoutMs: 20 });
  console.log(JSON.stringify(harness.claim(staff, "worker-loss")));
  process.exit(9);
}
const folder = mkdtempSync(join(tmpdir(), "capstone-drill-"));
const path = join(folder, "drill.sqlite");
try {
  await drill(path);
} finally {
  rmSync(path, { force: true });
  rmdirSync(folder);
}
