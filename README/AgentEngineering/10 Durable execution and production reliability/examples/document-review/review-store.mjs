import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { DatabaseSync } from "node:sqlite";

export function openReviewStore(path) {
  const db = new DatabaseSync(path);
  db.exec(`
    CREATE TABLE IF NOT EXISTS reviews (
      tenant TEXT NOT NULL, id TEXT NOT NULL, version TEXT NOT NULL,
      revision INTEGER NOT NULL, state TEXT NOT NULL, artifact TEXT NOT NULL,
      PRIMARY KEY (tenant, id)
    ) STRICT
  `);
  const select = db.prepare("SELECT * FROM reviews WHERE tenant = ? AND id = ?");
  const advance = db.prepare(`
    UPDATE reviews
    SET state = ?, artifact = ?, revision = revision + 1
    WHERE tenant = ? AND id = ? AND revision = ? AND state = ?
  `);
  const allowed = {
    queued: new Set(["reviewed", "cancelled"]),
    reviewed: new Set(["approved", "cancelled"]),
    approved: new Set(),
    cancelled: new Set(),
  };

  return {
    create({ tenant, id, version }) {
      db.prepare("INSERT INTO reviews VALUES (?, ?, ?, 0, 'queued', '{}')").run(tenant, id, version);
    },
    get(tenant, id) {
      const row = select.get(tenant, id);
      return row && { ...row, artifact: JSON.parse(row.artifact) };
    },
    transition({ tenant, id, revision, from, to, artifact }) {
      if (!Object.hasOwn(allowed, from) || !allowed[from].has(to)) return false;
      assert(artifact && typeof artifact === "object" && !Array.isArray(artifact));
      return Number(advance.run(to, JSON.stringify(artifact), tenant, id, revision, from).changes) === 1;
    },
    close() { db.close(); },
  };
}

function check() {
  const directory = mkdtempSync(join(tmpdir(), "durable-review-"));
  const path = join(directory, "reviews.sqlite");
  try {
    const child = spawnSync(process.execPath, [fileURLToPath(import.meta.url), "--worker", path]);
    if (child.error) throw child.error;
    assert.equal(child.status, 9, child.stderr.toString());

    const recovered = openReviewStore(path);
    try {
      assert.deepEqual(recovered.get("docs", "r1"), {
        tenant: "docs", id: "r1", version: "policy-v1", revision: 1,
        state: "reviewed", artifact: { sourceId: "policy-r3", finding: "Verify rollout note." },
      });
      assert.equal(recovered.get("other", "r1"), undefined);
      assert.equal(recovered.transition({ tenant: "docs", id: "r1", revision: 0,
        from: "reviewed", to: "approved", artifact: { stale: true } }), false);
      assert.equal(recovered.transition({ tenant: "docs", id: "r1", revision: 1,
        from: "reviewed", to: "approved", artifact: { approvalId: "fixture-a1" } }), true);
      assert.equal(recovered.get("docs", "r1").revision, 2);
    } finally {
      recovered.close();
    }
    console.log("New process restored revision 1 and advanced exactly once");
  } finally {
    rmSync(path, { force: true });
    rmdirSync(directory);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (process.argv[2] === "--worker") {
    const store = openReviewStore(process.argv[3]);
    store.create({ tenant: "docs", id: "r1", version: "policy-v1" });
    assert(store.transition({ tenant: "docs", id: "r1", revision: 0, from: "queued",
      to: "reviewed", artifact: { sourceId: "policy-r3", finding: "Verify rollout note." } }));
    process.exit(9); // Simulate process loss immediately after a committed transition.
  } else {
    check();
  }
}
