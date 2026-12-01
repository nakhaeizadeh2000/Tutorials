# Durable execution and production reliability

Turn the document reviewer into a recoverable, observable service with persisted run decisions and controlled deployment.

## 1. State and recovery

### [1.1. Durable run state and checkpoint resume](<sections/1. State and recovery/1.1. Durable run state and checkpoint resume.md>)

1. **Persist the evidence needed to resume** — Store tenant, run, policy version, status and artifact in an atomic checkpoint.
2. **Restart a process after a committed checkpoint** — Run a local on-disk fixture and check the owner, artifact and revision recovered by a different process.

### [1.2. Idempotency orchestration history and replay](<sections/1. State and recovery/1.2. Idempotency orchestration history and replay.md>)

1. **Reconcile before repeating an external effect** — Use a stable scoped idempotency key and retrieve the status of an earlier request.
2. **Replay Temporal history without calling the tool** — Run two histories in a pinned local server and check activity counts during replay.

### [1.3. Human in the loop events and cancellation](<sections/1. State and recovery/1.3. Human in the loop events and cancellation.md>)

1. **Resume from a correlated event** — Validate the exact pending record and make duplicate and stale events harmless.
2. **Cancel without accepting late work** — Restore simulated wait state, validate a new session's approval and abort a downstream task.

## 2. Serving and operating

### [2.1. Queues workers and failure containment](<sections/2. Serving and operating/2.1. Queues workers and failure containment.md>)

1. **Normalize triggers into one queue** — Give manual, scheduled and webhook entry points the same job receipt and scope.
2. **Bound retries and quarantine failures** — Verify a retryable failure, a permanent rejection and exhaustion.

### [2.2. Deployment versioned runs and rollback](<sections/2. Serving and operating/2.2. Deployment versioned runs and rollback.md>)

1. **Version new and existing runs separately** — Persist the full decision policy needed to complete pending work.
2. **Deploy a local tenant-scoped service and roll it back** — Exercise the three running versions over real loopback requests.

### [2.3. Performance and capacity decisions](<sections/2. Serving and operating/2.3. Performance and capacity decisions.md>)

1. **Identify queue time, model time and throttling** — Measure comparable populations and preserve the cost of failed attempts.
2. **Reproduce a synthetic load comparison** — Use the same burst and acceptance results to isolate queue and cache changes.

## 3. Overlaps to avoid

### [3.1. Reliability boundaries](<sections/3. Overlaps to avoid/3.1. Reliability boundaries.md>)

1. **Route reliability questions to the owning layer** — Locate the state, policy and observed effects needed to resolve a failure.
2. **Design a minimal incident probe** — Recover one queued job through a rollback and show the retained result.

[← Back to track](<../README.md>)
