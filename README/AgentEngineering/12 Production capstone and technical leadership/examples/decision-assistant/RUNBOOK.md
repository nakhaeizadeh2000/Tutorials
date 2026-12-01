# Decision assistant runbook

## Alert and ownership

- The service owner owns tenant scope, deployment, routing defaults and restoration. The on-call operator can pause admissions and restore the known-good route.
- The evaluation owner maintains the held-out set and independently verifies acceptance. The domain owner approves the exact memo revision. The data owner approves suppliers and regions.
- Keep an incident record for a verified unauthorized effect, repeated timeouts or oldest claim age above the agreed limit. A missing or contradictory evidence source is an unresolved outcome and has its own queue.

## Respond

1. Preserve the affected request scope, trace and pending approvals. Query the run's stored revision and claimed stage.
2. Pause new admissions for the affected cohort if the wrong scope, model or observability rule can repeat. For an unauthorized effect, escalate immediately to the service and data owners.
3. Before replacing a worker, inspect the lease and any observed external receipt. Stop if the effect is uncertain and no safe reconciliation surface is available.
4. Restore the prior admission default after collecting the failing trace. Pending work resumes on its pinned policy only if that policy remains safe.
5. Confirm the service accepts a scoped known-good request, rejects the same resource from another tenant and rejects stale publication approval. Resume gradually and record the time and owner.

## Rehearse locally

Run `node check.mjs` to verify the pinned review and exact publication. Run `node drill.mjs` to observe lease expiry, a late result, timeout, exhausted budget and denied approval. The [operational review](<../../sections/2. Teach and lead/2.1. Operational design review.md>) assigns the incident roles and corrective evidence. The [adoption exercise](<../../sections/2. Teach and lead/2.3. Adoption and ownership.md>) supplies rollout thresholds.
