# Decision assistant portfolio

The assistant drafts decisions from scoped source packets, requests an independent reviewer when the evidence warrants it, and records an authorized publication only at the tested revision. The workbook result is a synthetic publication in SQLite. The tool gateway and its on-disk recovery can be exercised locally.

## Reproduce the evidence

Use Node.js 24 and pnpm 11.25.0. Install the exact dependencies from the [manifest](<package.json>) and [lockfile](<pnpm-lock.yaml>) with `pnpm install --frozen-lockfile --ignore-scripts`.

| Evidence | Command or artifact |
| --- | --- |
| Architecture and decision | [ADR-001 and requirements](<../../sections/1. Build and defend/1.1. Requirements and architecture decision records.md>) |
| Role instructions | [Think Tank skill](<think-tank/SKILL.md>) |
| Policies and provider fixture routes | [Harness](<harness.mjs>) |
| Redacted trace and recovery | `node check.mjs` |
| Local HTTP gateway | `node serve.mjs --network` |
| Equal ceilings and failure evidence | `node drill.mjs` |
| Measured Codex effort pilot | [Medium, High and adaptive comparison](<../../../11 Agent evaluation and observability/sections/1. Evaluation design/1.3. Repeated trials and fair comparisons.md>) |

## Design defense

The fixture applies two reviewer calls across four adaptive runs and accepts all four. The fixed topology also accepts all four with four reviewer calls. The single route accepts two. The adaptive route adds a narrow review only when an appropriate source exists and the draft failed verification. For missing evidence, the result records the open check. Each policy has the same ceiling.

The drill recovers from a lost worker and refuses its old result after a replacement starts. A wrong revision or destination gives no effect. To assess a real deployment, test authenticated provider routes, usage and acceptance on held-out tenant cases under separately approved scopes.

## Mentoring assignment

Review a peer design that retries every model or tool failure. Ask the author to name one failure that benefits from retry and one that requires a recorded receipt first. Request a scoped change, the exact regression and the trace that proves the effect. Ask the author to explain their revised design in their own words.
