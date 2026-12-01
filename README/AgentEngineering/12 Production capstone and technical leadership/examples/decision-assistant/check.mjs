import assert from "node:assert/strict";
import { mkdtempSync, rmSync, rmdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { openHarness, packets } from "./harness.mjs";

const staff = { id: "staff", role: "analyst", tenant: "docs" };
const owner = { id: "owner", role: "owner", tenant: "docs" };
const folder = mkdtempSync(join(tmpdir(), "capstone-decision-"));
const path = join(folder, "decisions.sqlite");
let harness = openHarness(path);
try {
  assert(harness.submit(staff, { id: "migration", packetId: "conflict", topology: "adaptive", budget: 4 }));
  const first = await harness.advance(staff, "migration");
  assert.equal(first.stage, "review");
  assert.equal(first.spent, 1);
  harness.close();
  harness = openHarness(path);
  const draft = await harness.advance(staff, "migration");
  assert.equal(draft.state, "awaiting-approval");
  assert.deepEqual(draft.memo.citations, [{ id: "R", revision: 3 }, { id: "P", revision: 1 }]);
  assert.equal(draft.memo.decision, "postpone");
  assert(draft.memo.dissent);
  assert.equal(harness.get({ ...staff, tenant: "other" }, draft.id), undefined);
  assert.equal(harness.approve(owner, draft.id, draft.revision - 1, "internal-fixture"), null);
  const accepted = harness.approve(owner, draft.id, draft.revision, "internal-fixture");
  assert.equal(accepted.state, "published-fixture");
  assert.equal(accepted.publication.decisionRevision, draft.revision);
  assert.equal(harness.approve(owner, draft.id, draft.revision, "internal-fixture"), null);
  assert(draft.events.filter(({ kind }) => kind === "started").every(({ provider }) => provider === "openai"));

  assert(harness.submit(staff, { id: "public", packetId: "publicConflict", topology: "adaptive", budget: 4 }));
  await harness.advance(staff, "public");
  const publicRun = await harness.advance(staff, "public");
  const workers = publicRun.events.filter(({ kind }) => kind === "started");
  assert.deepEqual(workers.map(({ provider }) => provider), ["openai", "google"]);
  assert(!JSON.stringify(publicRun.events).includes(JSON.stringify(packets.publicConflict)));
  assert.equal(publicRun.state, "awaiting-approval");
  console.log(JSON.stringify({ kind: "redacted-trace", events: publicRun.events }));
  console.log("Recovered a pending review, recorded one scoped approval and verified two model routes");
} finally {
  harness.close();
  rmSync(path, { force: true });
  rmdirSync(folder);
}
