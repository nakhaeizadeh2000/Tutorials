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

[← Back to track](<../README.md>)
