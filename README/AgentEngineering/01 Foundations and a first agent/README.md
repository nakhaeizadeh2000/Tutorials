# Foundations and a first agent

Trace a small support assistant from a user request to a result you can verify. You will distinguish the responsibilities of the model, harness and tool before running a first local TypeScript agent.

## 1. Control and responsibilities

### [1.1. Model workflow agent and harness](<sections/1. Control and responsibilities/1.1. Model workflow agent and harness.md>)

1. **Assign responsibility for each step** — Distinguish the model, workflow, agent and harness in an order support system.
2. **Trace the evidence behind an answer** — Run a local simulation of a permitted lookup and a denied request.
3. **Locate a failure at the right boundary** — Explain how an answer can misstate what the system observed.

### [1.2. Choosing a workflow or agent](<sections/1. Control and responsibilities/1.2. Choosing a workflow or agent.md>)

1. **Define the outcome and constraints** — Separate what the user wants from how the system can establish success.
2. **Put predictable choices in code** — Compare a fixed workflow with a model-assisted decision on observable cases.
3. **Decide when more autonomy earns its cost** — Use failure evidence to choose a simpler or more flexible design.

## 2. First execution

### [2.1. ChatGPT Work Codex and API setup](<sections/2. First execution/2.1. ChatGPT Work Codex and API setup.md>)

1. **Identify the execution surface** — Determine which workspace, files and credentials an agent can use.
2. **Run the same read-only task three ways** — Compare a ChatGPT attachment, a local Codex file and an explicit API input.
3. **Diagnose setup and access failures** — Separate setup, identity and transport errors from an incorrect answer.

### [2.2. First TypeScript agent with one tool](<sections/2. First execution/2.2. First TypeScript agent with one tool.md>)

1. **Define one tool and its observation** — Give a read-only order lookup a typed result and a call identifier.
2. **Connect two model turns through the harness** — Run a TypeScript fixture that feeds an observation back and returns the resulting artifact.
3. **Verify which calls actually occurred** — Assert the order of events and stop invalid proposals before lookup.

### [2.3. Diagnose the first failed run](<sections/2. First execution/2.3. Diagnose the first failed run.md>)

1. **Locate the last established outcome** — Distinguish a policy decision, a failed lookup and a supported or unsupported claim.
2. **Reproduce failure with a small trace** — Inject distinct failures and assert which tool calls and observations actually occurred.
3. **Choose a recovery action from the evidence** — Decide when to clarify, retry a read or reject the answer.

## 3. Overlaps to avoid

### [3.1. Foundations boundaries](<sections/3. Overlaps to avoid/3.1. Foundations boundaries.md>)

1. **Route questions to the right owner** — Find the existing vocabulary, TypeScript, repository and service-contract lessons.
2. **Write a handoff for a stuck run** — Name the boundary and the next observation before changing code or configuration.
3. **Explain what the first domain establishes** — Distinguish a verified fixture from a live provider or service check.

[← Back to track](<../README.md>)
