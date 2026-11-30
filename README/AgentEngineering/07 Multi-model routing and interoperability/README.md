# Multi-model routing and interoperability

Choose a compatible model and effort for each task. Start with a GPT-only policy, then add provider adapters, failure handling and tools or remote agents that cross organizational boundaries.

## 1. Selecting and swapping models

### [1.1. Capability and policy matrix](<sections/1. Selecting and swapping models/1.1. Capability and policy matrix.md>)

1. **Separate model features from routing policy** — Record model support, approved endpoints, tools and cost limits per task.
2. **Route different tasks within OpenAI** — Run a GPT-only policy that selects a model and reasoning effort for easy, ordinary and demanding work.
3. **Make rejection and escalation observable** — Keep a reason for each selection and refuse incompatible or over-budget dispatch.

### [1.2. OpenAI Gemini and Claude adapters](<sections/1. Selecting and swapping models/1.2. OpenAI Gemini and Claude adapters.md>)

1. **Define a small portable contract** — Map request, completion, truncation and unsupported capabilities across providers.
2. **Test three adapters with recorded shapes** — Normalize provider-specific text and failure results without credentials.
3. **Run and verify a single-provider smoke test** — Use explicit authorization and versions, and keep wire behavior visible.

### [1.3. Escalation fallback and failover](<sections/1. Selecting and swapping models/1.3. Escalation fallback and failover.md>)

1. **Respond to the cause of failure** — Distinguish a missing source, a reasoning failure, provider pressure and unknown mutation outcome.
2. **Increase GPT reasoning effort from feedback** — Run a bounded OpenAI-only policy that escalates after a concrete verifier finding.
3. **Keep failover inside policy** — Reject cross-provider data transfers and unsafe write retries.

[← Back to track](<../README.md>)
