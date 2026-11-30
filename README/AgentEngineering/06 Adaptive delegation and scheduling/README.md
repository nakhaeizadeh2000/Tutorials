# Adaptive delegation and scheduling

Build a support triage scheduler that chooses workers by capability and expected value. Enforce limits and handle queue pressure, partial results and worker cancellation.

## 1. Allocation policies

### [1.1. Capability registry and task decomposition](<sections/1. Allocation policies/1.1. Capability registry and task decomposition.md>)

1. **Decompose work into testable assignments** — Attach a capability, deadline, data scope and evidence requirement to every job.
2. **Match only eligible workers** — Use a local registry to filter candidates before ranking them.
3. **Handle a missing capability explicitly** — Decide what the user can receive when no eligible worker is available.

### [1.2. Dynamic spawn and scale-down](<sections/1. Allocation policies/1.2. Dynamic spawn and scale-down.md>)

1. **Decide when another worker adds value** — Distinguish a missing capability from duplicate effort.
2. **Reuse capacity and cancel surplus work** — Exercise direct handling, worker reuse, specialist launch and cancellation.
3. **Close the lifecycle from observed state** — Release the slot only after cleanup or a recorded terminal worker outcome.

### [1.3. Concurrency depth time and spend caps](<sections/1. Allocation policies/1.3. Concurrency depth time and spend caps.md>)

1. **Bound separate dimensions of work** — Define the effect of concurrency, nesting, inherited deadlines and spending.
2. **Reserve before starting a child** — Test overlapping admissions against the same budget.
3. **Settle usage and reject exhausted work** — Release capacity at observed completion and keep actual charges.

## 2. Scheduler under pressure

### [2.1. Priority fairness and backpressure](<sections/2. Scheduler under pressure/2.1. Priority fairness and backpressure.md>)

1. **Protect the queue at admission** — Set global and per-tenant limits and explain what the caller sees on overload.
2. **Test priority and aging** — Exercise urgent work, waiting promotion and overdue jobs under a deterministic clock.
3. **Diagnose starvation from metrics** — Measure waiting and rejections by tenant as well as total throughput.

### [2.2. Partial progress deduplication and cancellation](<sections/2. Scheduler under pressure/2.2. Partial progress deduplication and cancellation.md>)

1. **Identify requests and attempts separately** — Deduplicate a request within its owner scope and track individual worker attempts.
2. **Reject late or incompatible results** — Simulate duplicate submission, expiry, cancellation and a failed join.
3. **Keep usable partial evidence** — Report verified branches without implying the whole task passed.

### [2.3. Compare fixed dynamic and single agent runs](<sections/2. Scheduler under pressure/2.3. Compare fixed dynamic and single agent runs.md>)

1. **Compare policies on the same review set** — Define a single worker, a fixed team and an adaptive condition under equal ceilings.
2. **Measure the effect of a missed escalation** — Run a fixture comparison with normal, complex and misclassified requests.
3. **Tune a policy from failures as well as successes** — Explain when to add a worker and when more work changes little.

## 3. Overlaps to avoid

### [3.1. Scheduling boundaries](<sections/3. Overlaps to avoid/3.1. Scheduling boundaries.md>)

1. **Distinguish admission routing and recovery** — Explain where worker capacity, model selection and durable state belong.
2. **Diagnose an overloaded routing request** — Trace consumer capacity, task feasibility and supplier failure separately.
3. **Decide where to store the next decision** — Identify which facts should survive a restart and which must be checked again.

[← Back to track](<../README.md>)
