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

[← Back to track](<../README.md>)
