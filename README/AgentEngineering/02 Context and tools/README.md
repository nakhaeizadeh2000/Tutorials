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

[← Back to track](<../README.md>)
