# Context and tools

Build the context and tool boundaries for a support assistant. You will track where instructions come from, choose source material and check what a tool proposal can actually authorize.

## 1. Instructions and context

### [1.1. Instruction scope and precedence](<sections/1. Instructions and context/1.1. Instruction scope and precedence.md>)

1. **Identify instruction source and scope** — Tell platform instructions, application rules, repository guidance, user requests and retrieved data apart.
2. **Resolve a reproducible conflict** — Use code to keep user formatting choices separate from tool authority.
3. **Check which rules survive follow-up** — Distinguish provider-specific instruction lifetime from repository discovery and deterministic policy.

### [1.2. Context budgets and source selection](<sections/1. Instructions and context/1.2. Context budgets and source selection.md>)

1. **Account for the whole request** — Reserve space for a useful answer and identify what contributes to input size.
2. **Select evidence inside a measured limit** — Build a byte-bounded fixture that retains required context and skips oversized excerpts.
3. **Respond when the evidence cannot fit** — Distinguish readable partial context from an unsafe silent omission.

### [1.3. Retrieval citations and memory](<sections/1. Instructions and context/1.3. Retrieval citations and memory.md>)

1. **Retrieve the version that applies** — Filter by caller scope and effective date before selecting evidence.
2. **Check that a citation supports a claim** — Reject stale, unknown and mismatched sources in an executable fixture.
3. **Give user memory an independent lifecycle** — Save and delete a preference without changing the source of the business rule.

## 2. Tools and structured results

### [2.1. Tool and output schemas](<sections/2. Tools and structured results/2.1. Tool and output schemas.md>)

1. **Define contracts at both boundaries** — Distinguish a tool argument schema from the format of a user-facing answer.
2. **Validate shape and meaning** — Run malformed, structurally invalid and semantically unsupported cases through independent checks.
3. **Handle refusals and incomplete results** — Decide what the application may do when a structured answer is unavailable.

### [2.2. Tool state and authority](<sections/2. Tools and structured results/2.2. Tool state and authority.md>)

1. **Distinguish a read, a proposal and a write** — Describe the state change each capability can produce.
2. **Enforce authority before mutation** — Capture a draft and demonstrate that a blocked operation leaves the original state unchanged.
3. **Return an outcome the caller can verify** — Choose a useful alternative when the proposed action cannot run.

### [2.3. Context compaction and provenance](<sections/2. Tools and structured results/2.3. Context compaction and provenance.md>)

1. **Separate a summary from authoritative state** — Preserve tool limits and evidence identifiers independently of model context.
2. **Resume a simulated long run** — Use compacted context and reload the current source before validating a claim.
3. **Choose what must remain inspectable** — Plan how to recover exact sources and distinguish a provider's opaque state from application records.

## 3. Overlaps to avoid

### [3.1. Context and tool boundaries](<sections/3. Overlaps to avoid/3.1. Context and tool boundaries.md>)

1. **Route source, format and permission questions** — Find the existing owners of retrieval, JSON contracts and authorization.
2. **Diagnose a mixed request in order** — Use separate evidence for source currency, structured output and action authority.
3. **Choose where to deepen the harness** — Identify which improvements belong to the loop and which belong to the evidence layer.

[← Back to track](<../README.md>)
