# Agent loops and harness internals

Build the runtime that chooses, executes and verifies agent steps. Start with a bounded TypeScript loop and add streaming, repair, cancellation and reproducible budget accounting.

## 1. The execution loop

### [1.1. Observe decide act and stop](<sections/1. The execution loop/1.1. Observe decide act and stop.md>)

1. **Name the inputs and transitions** — Trace a decision from recorded observations through the tool boundary.
2. **Implement a bounded TypeScript loop** — Use explicit decision and outcome variants and enforce a model-turn cap.
3. **Separate a final proposal from success** — Verify a proposed final answer against the actual observation before reporting completion.

### [1.2. Streaming tool result mapping and output validation](<sections/1. The execution loop/1.2. Streaming tool result mapping and output validation.md>)

1. **Correlate items with calls** — Distinguish streamed output fragments, completed tool arguments and tool-call identifiers.
2. **Assemble and verify an interrupted stream** — Consume interleaved fixture events and keep incomplete or malformed requests from running.
3. **Return results to the right requests** — Check the call identifiers before feeding tool observations back into the loop.

### [1.3. Planning verification and repair loops](<sections/1. The execution loop/1.3. Planning verification and repair loops.md>)

1. **Plan around an observable deliverable** — Give a documentation review task a reference and an explicit acceptance rule.
2. **Use verifier feedback to repair a draft** — Run the same loop with a correctable draft and with a writer that makes no progress.
3. **Stop when another attempt cannot help** — Distinguish a fix, a repeated failure and a spent repair budget.

## 2. Runtime controls

### [2.1. Deadlines retries and cancellation](<sections/2. Runtime controls/2.1. Deadlines retries and cancellation.md>)

1. **Share a deadline across attempts** — Define the total time budget and distinguish it from a per-call timeout.
2. **Forward cancellation to real work** — Prove that a stopped run interrupts a signal-aware local operation.
3. **Retry only eligible reads within the budget** — Reject exhausted and permanent failures without starting avoidable attempts.

### [2.2. Budget accounting and deterministic replay](<sections/2. Runtime controls/2.2. Budget accounting and deterministic replay.md>)

1. **Account in distinct budget units** — Distinguish estimated reservations from reported usage and count tool calls separately.
2. **Admit and settle each step** — Test token, spending and tool-call limits without contacting a model.
3. **Replay a decision from recorded inputs** — Demonstrate the same admission decision while keeping external effects out of replay.

### [2.3. Small harness design review](<sections/2. Runtime controls/2.3. Small harness design review.md>)

1. **Compare control and runtime responsibilities** — Contrast a fixed pipeline, a single dynamic loop and SDK orchestration on one support task.
2. **Test a representative difference** — Check whether a fixed and selective route return the same facts with different tool-call counts.
3. **Record the decision and its trigger for change** — Use the observed result to choose a design and specify what new evidence would change it.

## 3. Overlaps to avoid

### [3.1. Runtime boundaries](<sections/3. Overlaps to avoid/3.1. Runtime boundaries.md>)

1. **Route asynchronous and service questions** — Find the owners of concurrency, signal propagation and idempotent API contracts.
2. **Diagnose a cancelled run without guessing** — Identify the active boundary from a trace with a lost response and an unknown effect.
3. **Choose an appropriate replay and run check** — Decide what can be verified locally and what needs service evidence.

[← Back to track](<../README.md>)
