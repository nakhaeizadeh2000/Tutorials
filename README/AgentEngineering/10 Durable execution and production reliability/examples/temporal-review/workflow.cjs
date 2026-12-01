const { proxyActivities } = require("@temporalio/workflow");

const { findReceipt, publish } = proxyActivities({
  startToCloseTimeout: "5s",
  retry: { maximumAttempts: 2 },
});

async function releaseReview(approval) {
  const requestId = approval.tenant + "/" + approval.id;
  const prior = await findReceipt(requestId);
  if (prior) return prior;
  return publish(requestId);
}

module.exports = { releaseReview };
