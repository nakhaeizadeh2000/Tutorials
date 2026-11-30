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

[← Back to track](<../README.md>)
