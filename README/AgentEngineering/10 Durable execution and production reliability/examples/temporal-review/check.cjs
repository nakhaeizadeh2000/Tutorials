const assert = require("node:assert/strict");
const { randomUUID } = require("node:crypto");
const { TestWorkflowEnvironment } = require("@temporalio/testing");
const { Worker } = require("@temporalio/worker");

async function main() {
  const executable = { type: "cached-download", version: "v1.10.1" };
  const test = await TestWorkflowEnvironment.createLocal({ server: { executable } });
  const workflowsPath = require.resolve("./workflow.cjs");
  const taskQueue = "review-lab";
  const receipts = new Map([["docs/recovered", { id: "receipt-1" }]]);
  const calls = [];
  try {
    const worker = await Worker.create({
      connection: test.nativeConnection, taskQueue, workflowsPath,
      activities: {
        findReceipt: async (id) => {
          calls.push(["find", id]);
          return receipts.get(id) ?? null;
        },
        publish: async (id) => {
          calls.push(["publish", id]);
          const receipt = receipts.get(id) ?? { id: "receipt-2" };
          receipts.set(id, receipt);
          return receipt;
        },
      },
    });
    const histories = await worker.runUntil(async () => {
      const completed = [];
      for (const [id, receipt] of [["recovered", "receipt-1"], ["fresh", "receipt-2"]]) {
        const handle = await test.client.workflow.start("releaseReview", {
          workflowId: randomUUID(), taskQueue, args: [{ tenant: "docs", id }],
        });
        assert.deepEqual(await handle.result(), { id: receipt });
        completed.push(await handle.fetchHistory());
      }
      return completed;
    });
    for (const history of histories) await Worker.runReplayHistory({ workflowsPath }, history);
    assert.deepEqual(calls, [
      ["find", "docs/recovered"], ["find", "docs/fresh"], ["publish", "docs/fresh"],
    ]);
    console.log("Two histories replayed without additional activity invocations");
  } finally {
    await test.teardown();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
