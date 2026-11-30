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

## 2. Tool and agent interoperability

### [2.1. MCP client and server](<sections/2. Tool and agent interoperability/2.1. MCP client and server.md>)

1. **Discover the compatible MCP revision** — Explain modern per-request metadata and distinguish it from legacy initialization.
2. **Run a typed client and tool server** — Exchange JSON-RPC messages over a real local stdio connection.
3. **Check application identity and tool output** — Test a rejected revision, a blocked role and the expected structured result.

### [2.2. A2A remote-agent tasks](<sections/2. Tool and agent interoperability/2.2. A2A remote-agent tasks.md>)

1. **Discover a remote agent's contract** — Read its advertised interface, skill and authentication requirement.
2. **Exchange task state and artifacts** — Run a loopback HTTP client against a representative A2A 1.0 task service.
3. **Check task ownership and cancellation** — Verify that another caller cannot read a result and that a cancelled task carries no completed artifact.

### [2.3. Google ADK and Microsoft Agent Framework Foundry](<sections/2. Tool and agent interoperability/2.3. Google ADK and Microsoft Agent Framework Foundry.md>)

1. **Map one workflow to both SDKs** — Locate specialist roles, deterministic join rules and durable records in each implementation.
2. **Adapt a representative A2A reviewer** — Read its advertised interface and return application-owned evidence from the completed task.
3. **Choose hosting independently** — Distinguish SDK orchestration, protocol support and managed deployment obligations.

## 3. Overlaps to avoid

### [3.1. Provider and protocol boundaries](<sections/3. Overlaps to avoid/3.1. Provider and protocol boundaries.md>)

1. **Name who owns each decision** — Separate model selection, tool authorization, remote task ownership and hosting.
2. **Diagnose an incomplete specialist result** — Use observable evidence to change the right layer without replaying work.

[← Back to track](<../README.md>)
