# Adaptive delegation and scheduling

Build a support triage scheduler that chooses workers by capability and expected value. Enforce limits and handle queue pressure, partial results and worker cancellation.

## 1. Allocation policies

### [1.1. Capability registry and task decomposition](<sections/1. Allocation policies/1.1. Capability registry and task decomposition.md>)

1. **Decompose work into testable assignments** — Attach a capability, deadline, data scope and evidence requirement to every job.
2. **Match only eligible workers** — Use a local registry to filter candidates before ranking them.
3. **Handle a missing capability explicitly** — Decide what the user can receive when no eligible worker is available.

[← Back to track](<../README.md>)
