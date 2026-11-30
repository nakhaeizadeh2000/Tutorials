# Agent loops and harness internals

Build the runtime that chooses, executes and verifies agent steps. Start with a bounded TypeScript loop and add streaming, repair, cancellation and reproducible budget accounting.

## 1. The execution loop

### [1.1. Observe decide act and stop](<sections/1. The execution loop/1.1. Observe decide act and stop.md>)

1. **Name the inputs and transitions** — Trace a decision from recorded observations through the tool boundary.
2. **Implement a bounded TypeScript loop** — Use explicit decision and outcome variants and enforce a model-turn cap.
3. **Separate a final proposal from success** — Verify a proposed final answer against the actual observation before reporting completion.

[← Back to track](<../README.md>)
