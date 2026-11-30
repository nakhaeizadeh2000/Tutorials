# Multi-agent patterns and team coordination

Build a documentation review team whose roles, evidence and final ownership are explicit. Compare native delegation and SDK orchestration, then test the cost and value of multiple workers.

## 1. Roles and orchestration patterns

### [1.1. Agent subagent agent-as-tool and handoff](<sections/1. Roles and orchestration patterns/1.1. Agent subagent agent-as-tool and handoff.md>)

1. **Identify who owns the conversation** — Distinguish a helper result, a handoff and a native subagent run.
2. **Trace the two ownership patterns** — Run a local fixture that sends only the intended context and records the final speaker.
3. **Compare native and programmable delegation** — Ask for bounded workers on a supported host and record their contributions.

### [1.2. Sequential concurrent and supervisor patterns](<sections/1. Roles and orchestration patterns/1.2. Sequential concurrent and supervisor patterns.md>)

1. **Choose from task dependencies** — Identify when work must be sequenced, can overlap or needs a supervisor.
2. **Start independent workers and join explicitly** — Run two concurrent reviews and preserve a failed worker's scope.
3. **Define partial success before dispatch** — Separate required and optional findings and prevent false completion.

### [1.3. Role and artifact contracts](<sections/1. Roles and orchestration patterns/1.3. Role and artifact contracts.md>)

1. **Give each role one responsibility** — Define different inputs, permissions and verifiable artifacts for four roles.
2. **Check the returned artifact against the assignment** — Reject a result from the wrong revision or with a prohibited effect.
3. **Preserve provenance during integration** — Keep the task, snapshot and evidence visible to the coordinator.

## 2. Collaborative workflows

### [2.1. Independent review and synthesis](<sections/2. Collaborative workflows/2.1. Independent review and synthesis.md>)

1. **Collect first-pass findings independently** — Give reviewers the same question and evidence scope without peer conclusions.
2. **Resolve disagreement with evidence** — Run a synthesis fixture that preserves dissent and recognizes conflicting approved sources.
3. **Report unresolved claims accurately** — Keep source roles and limits visible in the final report.

### [2.2. Repository isolation and integration](<sections/2. Collaborative workflows/2.2. Repository isolation and integration.md>)

1. **Freeze the shared review input** — Give read-only reviewers a common base revision and explicit files.
2. **Verify bounded writes in a disposable repository** — Run Git to compare observed changes with the implementer's assigned scope.
3. **Integrate only after checking the actual diff** — Separate workspace separation, enforcement and integration evidence.

### [2.3. Single agent versus multi-agent comparison](<sections/2. Collaborative workflows/2.3. Single agent versus multi-agent comparison.md>)

1. **Use comparable tasks and budgets** — Keep the task snapshot, expected result and limits constant across topologies.
2. **Calculate quality cost and elapsed time** — Run a comparison against recorded fixture outcomes and preserve failures in the denominator.
3. **Choose a design from the measured trade-off** — Explain where specialist coverage earns extra cost and where a single agent is sufficient.

## 3. Overlaps to avoid

### [3.1. Team orchestration boundaries](<sections/3. Overlaps to avoid/3.1. Team orchestration boundaries.md>)

1. **Route each coordination question** — Distinguish loop rules, topology, dynamic assignment and Git operations.
2. **Diagnose an incomplete team result** — Use worker identity, scope and snapshot before deciding on a retry.
3. **Prepare for adaptive scheduling** — Identify what additional evidence is needed to justify adding a worker.

[← Back to track](<../README.md>)
