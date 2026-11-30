# Agent and Harness Engineering log

## [2026-12-01 00:06] Session 1 — Propose the Agent and Harness Engineering track

- Status: PARTIAL
- Context read: Complete root PROMPT.md, AGENTS.md, README.md, .tutorial/WORKFLOW.md, .tutorial/QUALITY.md and the Codex tutorial skill. Calibrated against the JavaScript track and Fundamentals indexes and the Engines, Sparse Arrays and Promise Chaining lessons. Checked relevant IT Vocabulary coverage and searched published tracks for overlap. The new track, its index, log and domain files were absent.
- Plan: Phase: PROPOSAL. The complete ordered curriculum, dependencies, assessment and source map follow in revision 1.
- Approval: pending; curriculum revision 1.
- Done: Calibrated against the JavaScript benchmark, investigated overlaps and prerequisites, reviewed primary sources and engineering case studies, and saved the full proposal. No teaching units are complete.
- Decisions: Proposed title and directory are Agent and Harness Engineering and AgentEngineering. ChatGPT Work and Codex are the primary user surfaces. Node.js and TypeScript are the implementation baseline. The production integration uses the NestJS Fastify adapter. See revision 1 for the platform capabilities and limitations.
- Files touched: README/AgentEngineering/LOG.md.
- Links fixed / added: None.
- Verification: Verified the Git root and absence of README/AgentEngineering before opening the log. Working tree and staging were clean before the log write, and the opening commit is be712309. Checked the order of 12 domains and 83 leaf outcomes, one Overlaps to avoid section per domain, five existing prerequisite paths, and the absence of a published track index. Mapped the requested capabilities to lessons and assessment. Runnable labs are future work.
- Next steps: Await user approval of curriculum revision 1. After approval, open an execution session, register the live track index, and proceed in the order below with the shared verification and unit-commit loop.

## Curriculum revision 1

### Audience, placement and outcome

An English-language track for software developers who want to configure agents in ChatGPT and Codex, write their own harness, and operate auditable agent systems. The harness is the code and environment around a model that manage tools, context, state, limits, and execution. Learners start by tracing a single run, then build repeatable workflows, add selective delegation, and defend architectural decisions with evidence.

Place the entry after Production Toolchain and before Mentor Capstone in the recommended root order. Domains 01–04 can be studied early with JavaScript, basic TypeScript, Git and shell literacy. The service and operations labs introduce the prerequisites they use and build on earlier backend, storage, testing, system design, deployment and observability knowledge. Preserve the existing order from API Synthesis to Enterprise App. The existing Git curriculum is a separate track.

### Implementation baseline and boundaries

- On 2026-12-01, official releases identify Node.js 24 and 26 as LTS and TypeScript 7.0.2 as a stable release. Use Node.js 24 LTS as the primary runtime because this workspace already has 24.22.3. Recheck compatibility on Node.js 26 LTS, and pin exact tested versions and lockfiles per runnable example. The exact SDK and model revisions are recorded when the relevant labs are implemented.
- ChatGPT Work is the conversational entry point. Codex is the repository workspace and coding-agent surface. Teach native skills and subagents where supported and document the plan, client, workspace and permission requirements. A hosted chat, a local Codex session and an independently operated service have different tools, state and identities.
- Use a small TypeScript harness with the OpenAI Responses API before introducing the OpenAI Agents SDK for JavaScript/TypeScript. Use GPT-6.2 Sol as the initial OpenAI reference model where available and gate live runs on configured access. Then connect a ChatGPT plugin with an MCP tool to a controlled backend where needed. External model selection, budget enforcement and long-running state are owned by that backend. ChatGPT supports the interaction through the tool surface available to the workspace. Its native model picker is a separate control.
- The main cross-provider build uses OpenAI plus Google Gemini and teaches a Claude adapter for contrasting behavior. Compare Google ADK and Microsoft Agent Framework/Foundry and make the interop lab runnable against a representative compatible remote agent. Record supported capabilities on adapter tests instead of assuming providers have identical tool, schema, streaming or cancellation semantics. Simulated providers support repeatable local tests with no paid credentials. Live provider and hosted platform labs list prerequisites and are verified separately.
- Pin the MCP 2026-07-28 revision from the current specification reference and teach explicit revision negotiation and access control. Use the A2A 1.0 specification family for the remote-agent lab subject to library compatibility. Check the release status of each integration and teach supported surfaces in the main lab. Label any preview in a bounded comparison and preserve a stable path to the outcome.
- Use a minimal CLI first and a NestJS service with the Fastify adapter for the deployed project. Use typed contracts, deterministic fixtures and a durable store. Compare the implementation with Temporal, Google ADK and Microsoft Agent Framework at their relevant decision points. Model training and fine-tuning, application-wide backend fundamentals and full platform setup belong to their respective tracks or learning paths.
- Canonical prerequisites already published include IT Vocabulary AI 4.1 on agents, workflows and MCP and 4.2 on evals and trust boundaries, JavaScript Async 13.5.2 on concurrency, TypeScript Async 18.2.2 on cancellation, and IT Vocabulary APIs 07.5.1 on idempotency. Reference their existing pages when implementing lessons. Framework and infrastructure prerequisites with planned tracks use an in-lesson brief prerequisite until a published target exists.

### 01 Foundations and a first agent — Junior

Distinguish the model from the environment and make the first observable run.

1. **Control and responsibilities**
   - 1.1 Model, workflow, agent and harness — trace which component proposes, validates, executes and verifies a tool action.
   - 1.2 Choosing a workflow or agent — identify what can be fixed in code and define a task's success and constraints.
2. **First execution**
   - 2.1 ChatGPT Work, Codex and API setup — run the same read-only task on the applicable surfaces, verify identity and distinguish chat access from API credentials and usage.
   - 2.2 First TypeScript agent with one tool — run a fixture-backed tool and assert the resulting artifact and trace.
   - 2.3 Diagnose the first failed run — distinguish unsupported output, denied action and a tool failure using observable results.
3. **Overlaps to avoid**
   - 3.1 Foundations boundaries — locate the owners of model vocabulary, TypeScript, Git and service design.

### 02 Context and tools — Junior to Mid

Control what the model sees and give tools contracts that code can verify.

1. **Instructions and context**
   - 1.1 Instruction scope and precedence — compare system, application, repository and task instructions on a reproducible case.
   - 1.2 Context budgets and source selection — construct a relevant context from large inputs and measure what is loaded.
   - 1.3 Retrieval, citations and memory — build a source-backed answer with stale and missing evidence cases and a deletable memory store.
2. **Tools and structured results**
   - 2.1 Tool and output schemas — implement argument validation, typed results and semantic checks.
   - 2.2 Tool state and authority — separate reads, proposals and mutations and demonstrate a stopped write with a legitimate alternative.
   - 2.3 Context compaction and provenance — retain source references and hard constraints across a simulated long run.
3. **Overlaps to avoid**
   - 3.1 Context and tool boundaries — route retrieval vocabulary, JSON contracts and authorization to their owners.

### 03 Agent loops and harness internals — Mid

Implement the core runtime in TypeScript before using framework abstractions.

1. **The execution loop**
   - 1.1 Observe, decide, act and stop — implement typed transitions and distinguish a finish signal from successful completion.
   - 1.2 Streaming, tool result mapping and output validation — correlate calls, reconstruct results, and handle interruption and malformed output.
   - 1.3 Planning, verification and repair loops — cap turns and repair attempts and use a real verifier to determine completion.
2. **Runtime controls**
   - 2.1 Deadlines, retries and cancellation — propagate one deadline, bound retries, and demonstrate that a cancelled branch stops consuming work.
   - 2.2 Budget accounting and deterministic replay — enforce cost, token and tool-call limits and replay recorded decisions with fixture responses.
   - 2.3 Small-harness design review — compare a fixed pipeline, a single dynamic loop and SDK orchestration on the same task.
3. **Overlaps to avoid**
   - 3.1 Runtime boundaries — reuse JavaScript async, TypeScript cancellation and idempotency owners.

### 04 Skill engineering and repository harnesses — Mid

Make agent capabilities discoverable, repeatable, testable and maintainable.

1. **Skill design**
   - 1.1 Skill versus prompt, hook, tool and agent — choose the smallest suitable mechanism and define its ownership.
   - 1.2 SKILL.md, metadata and progressive disclosure — write a skill with targeted trigger text, references and optional scripts.
   - 1.3 Skill invocation and distribution — verify installation and routing, test tool dependencies and document ChatGPT/Codex portability.
2. **Repository operations**
   - 2.1 AGENTS.md as a repository map — define local instructions, documented architecture and discoverable verification commands.
   - 2.2 Headless Codex, hooks and CI checks — make a guarded test or review workflow repeatable and verify its status and artifact.
   - 2.3 Skill evaluation and upgrades — measure trigger precision, regressions, script failures and backward compatibility.
3. **Overlaps to avoid**
   - 3.1 Skill and repository boundaries — distinguish portable skill content, host policy and project-specific automation.

### 05 Multi-agent patterns and team coordination — Mid to Senior

Introduce explicit delegation and show how it changes control, context and cost.

1. **Roles and orchestration patterns**
   - 1.1 Agent, subagent, agent-as-tool and handoff — compare ownership and context transfers in the native and SDK versions.
   - 1.2 Sequential, concurrent and supervisor patterns — implement a parallel fan-out and join with a partial-result policy.
   - 1.3 Role and artifact contracts — give planner, researcher, implementer and reviewer distinct inputs, permissions and verifiable outputs.
2. **Collaborative workflows**
   - 2.1 Independent review and synthesis — collect evidence before sharing peer conclusions and preserve disagreement in the final report.
   - 2.2 Repository isolation and integration — demonstrate read-only parallel review, bounded write ownership and integration checks in a disposable repo.
   - 2.3 Single-agent versus multi-agent comparison — measure quality, cost and elapsed time on the same fixtures and justify the simplest topology.
3. **Overlaps to avoid**
   - 3.1 Team orchestration boundaries — retain loop control in Domain 03, dynamic allocation in Domain 06 and Git mechanics in their owner.

### 06 Adaptive delegation and scheduling — Senior to Master

Allocate workers by task value and enforce the decision with code.

1. **Allocation policies**
   - 1.1 Capability registry and task decomposition — attach a capability, deadline, data scope and evidence requirement to each job.
   - 1.2 Dynamic spawn and scale-down — add a specialist when independent work is valuable, reuse an idle worker when useful, and cancel surplus branches when the acceptance criteria are met.
   - 1.3 Concurrency, depth, time and spend caps — enforce limits with parent and child budgets across nested runs and reject new work on exhaustion.
2. **Scheduler under pressure**
   - 2.1 Priority, fairness and backpressure — implement queue admission and per-tenant limits and diagnose starvation.
   - 2.2 Partial progress, deduplication and cancellation — handle duplicate jobs, deadline expiry, failed joins and late results.
   - 2.3 Compare fixed, dynamic and single-agent runs — tune the policy using task difficulty, quality gains, latency and cost per successful task.
3. **Overlaps to avoid**
   - 3.1 Scheduling boundaries — reserve model selection for Domain 07 and durable recovery for Domain 10.

### 07 Multi-model routing and interoperability — Senior to Master

Select providers per role and distinguish a model adapter from a remote agent.

1. **Selecting and swapping models**
   - 1.1 Capability and policy matrix — express tool, schema, context, data-residency and price constraints in runnable selection rules.
   - 1.2 OpenAI, Gemini and Claude adapters — normalize the shared contract and expose provider-specific behavior with feature checks and a live smoke test where credentials are available.
   - 1.3 Escalation, fallback and failover — route a harder task to a stronger model, classify provider failure, and avoid sending restricted data or replaying writes on fallback.
2. **Tool and agent interoperability**
   - 2.1 MCP client and server — build a typed tool integration, exercise capability negotiation and validate the user's tool identity.
   - 2.2 A2A remote-agent tasks — exchange agent capability information, track task status, and verify artifact ownership, cancellation and authorization.
   - 2.3 Google ADK and Microsoft Agent Framework/Foundry — map the capstone's roles and state to both approaches and connect a representative remote-agent implementation through its supported interface.
3. **Overlaps to avoid**
   - 3.1 Provider and protocol boundaries — keep task routing, service ownership and transport semantics separately testable.

### 08 The Think Tank skill and service — Master

Build the requested end-to-end multi-agent think tank in two runnable forms.

1. **ChatGPT and Codex experience**
   - 1.1 Think Tank SKILL.md — route a substantial question through scoped research, critique and synthesis and handle small questions directly.
   - 1.2 Native team execution — run specialist subagents where the surface supports them and produce a cited decision memo with alternatives, dissent and open questions.
   - 1.3 Test when the skill should activate — exercise ambiguous prompts, unavailable delegation and two conflicting sources.
2. **Multi-provider version**
   - 2.1 ChatGPT front end and MCP tool bridge — send a bounded request to an OpenAI-centered coordinator behind a NestJS Fastify service and return inspectable artifacts.
   - 2.2 Per-role models and adaptive membership — compare a GPT-led run with specialist Gemini or Claude runs and add or remove a reviewer when the evidence and budget justify it.
   - 2.3 Evidence arbitration and a review handoff — require reproducible citations, preserve unresolved disagreements and pause for approval at a consequential action.
3. **Overlaps to avoid**
   - 3.1 Think Tank boundaries — reuse skills, routing and controls and link to where each mechanism was first built.

### 09 Trust, permissions and enterprise governance — Senior to Expert

Constrain authority regardless of model output or delegated role.

1. **Security controls**
   - 1.1 Agent threat modeling — draw trust boundaries for users, agents, tools, retrieved content and suppliers.
   - 1.2 Tool permissions and sandboxing — enforce least privilege, service identities, workspace isolation, egress rules and approval for side effects.
   - 1.3 Untrusted instructions and verification — prove that unauthorized toy requests and invalid tool calls are rejected in fixture-based defensive tests.
   - 1.4 Plugin and skill supply chain — pin provenance, review new capabilities and roll back a misconfigured skill or integration.
2. **Governance in practice**
   - 2.1 Tenant isolation, retention and residency — redact sensitive values, restrict model routing and test deletion and access boundaries.
   - 2.2 Approval and audit trails — bind each approval to the proposed identity, parameters and scope and reconstruct what actually ran.
3. **Overlaps to avoid**
   - 3.1 Security boundaries — build on security vocabulary and production tooling without repeating general authentication or compliance.

### 10 Durable execution and production reliability — Master to Expert

Keep the system bounded and recoverable across failures, deployments and long runs.

1. **State and recovery**
   - 1.1 Durable run state and checkpoint/resume — restart a worker mid-run and reconstruct progress and decisions from persisted state.
   - 1.2 Idempotency, orchestration history and replay — compare local persisted state with a Temporal replay lab and reconcile a write with an unknown outcome.
   - 1.3 Human-in-the-loop, events and cancellation — pause across sessions, correlate approvals, resume from an event and cancel downstream tasks.
2. **Serving and operating**
   - 2.1 Queues, workers and failure containment — compare a manual trigger, a scheduled run and a webhook, then bound retries and quarantine irrecoverable work.
   - 2.2 Deployment, versioned runs and rollback — deploy a tenant-scoped service and verify recovery across a model, prompt or policy change.
   - 2.3 Performance and capacity decisions — interpret latency percentiles, cache effects, rate limits and cost per completed task under load.
3. **Overlaps to avoid**
   - 3.1 Reliability boundaries — link distributed systems and deployment prerequisites and keep agent-specific evidence in this track.

### 11 Agent evaluation and observability — Master to Expert

Determine whether the whole system improved and where a failure originated.

1. **Evaluation design**
   - 1.1 Datasets, tasks and graders — build held-out fixtures with correct, ambiguous and failure cases and define success from environment state.
   - 1.2 Rule-based, human and model grading — calibrate judgments and inspect bias, disagreement and leakage.
   - 1.3 Repeated trials and fair comparisons — compare topologies, models and harnesses under the same budgets and report variance and scope.
2. **Traces and release evidence**
   - 2.1 Instrumentation and privacy — record step, worker and model spans plus quality, cost and latency metrics with OpenTelemetry-compatible traces and redaction.
   - 2.2 Trace grading and failure attribution — identify whether model, router, tool, state, permission or grader caused a failing run.
   - 2.3 Regression gates, shadow runs and canaries — evaluate a change before release, set stop criteria and show one failed rollout and its recovery.
3. **Overlaps to avoid**
   - 3.1 Evaluation boundaries — distinguish feature tests, benchmark results, product outcomes and production telemetry.

### 12 Production capstone and technical leadership — Expert to Mentor

Demonstrate the design and operational judgment expected in an advanced engineering portfolio.

1. **Build and defend**
   - 1.1 Requirements and architecture decision records — scope an internal technical decision assistant, document alternatives and specify latency, cost, quality and data-handling targets.
   - 1.2 Deliver a recoverable multi-agent system — integrate the Think Tank skill, approved roles, model adapters, tool gateway, auditable state and deployment.
   - 1.3 Comparative evaluation and failure drill — reproduce results against single-agent and fixed-team baselines and inject timeouts, worker loss, delayed results, spent budgets and failed approvals in controlled environments.
2. **Teach and lead**
   - 2.1 Operational design review — defend topology and cost choices, handle a live incident exercise and write a corrective plan backed by traces.
   - 2.2 Mentoring exercise and portfolio walkthrough — give actionable review feedback on a weaker design, teach one trade-off and present an evidence-based technical interview narrative.
   - 2.3 Adoption and ownership — plan a pilot, set escalation criteria, assign incident and evaluation owners, and document when to simplify or roll back.
3. **Overlaps to avoid**
   - 3.1 Capstone boundaries — show which prior lessons supply each mechanism and which generalized outcomes belong in Mentor Capstone.

### Practical assessment

Junior learners trace a read-only task and explain why a proposed tool call is distinct from an observed result. Mid-level learners implement a bounded loop, author a skill and prove a handled failure. Senior learners justify concurrency, authority and escalation choices with traces. Master learners ship the two Think Tank modes. Expert learners compare policies under equal budgets, reproduce a crash recovery and explain a failure using telemetry. Mentor learners conduct a design review and leave feedback another engineer can act on.

The final portfolio includes a runnable fixture-mode project, evidence for live integrations where access permits, design records, model and provider policies, a redacted trace, measured comparison results, a runbook and a short design defense. Compare single agent, fixed team and adaptive team using the same acceptance rubric, data and stated ceilings. Report quality, time, cost per successful run, escalation behavior and recovery evidence. These artifacts let a reviewer evaluate engineering judgment on comparable evidence.

### Research and evidence map

Sources were consulted for the proposal on 2026-12-01. Pin versions and refine the source set for each lesson during execution.

| Topics | Consulted source | Contribution and limit |
|---|---|---|
| 01–03 and 11 | [Stanford CS329Z](https://cs329z.stanford.edu/) and [roadmap.sh AI Engineer](https://roadmap.sh/ai-engineer) | Stanford's Fall 2026 syllabus supplies the sequence from components and hand-built loops to applied evaluation. Roadmap.sh provides a broader vocabulary and scope cross-check. Neither establishes platform behavior. |
| 01, 03–04 and 10 | [OpenAI's harness engineering case study](https://openai.com/index/harness-engineering/) and [Anthropic's long-running-agent case study](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents) | First-hand examples of repository legibility, verifiers and state handoff. Their observations apply to the reported setups. |
| 01 and 03–05, 08 | [OpenAI agent architectures](https://developers.openai.com/api/docs/guides/agents), [Codex and ChatGPT subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents), and [Agents SDK orchestration](https://openai.github.io/openai-agents-js/guides/multi-agent/) | Establish the runtime and delegation choices and the distinction between host-controlled and application-controlled execution. Confirm supported features on the actual client and SDK versions before use. |
| 04 and 08 | [Build skills](https://learn.chatgpt.com/docs/build-skills), [Agent Skills specification](https://agentskills.io/specification), and [AGENTS.md instructions](https://learn.chatgpt.com/docs/agent-configuration/agents-md) | Cross-check skill discovery and progressive disclosure against host-specific instruction and invocation behavior. |
| 05–06 and 11 | [Anthropic's multi-agent research case study](https://www.anthropic.com/research/multi-agent-research-system) | First-hand fan-out, specialization and cost trade-offs. Use the design as a testable hypothesis and measure gains against the capstone's own baselines. |
| 07–09 | [Google ADK](https://adk.dev/), [Google Cloud agent platform](https://docs.cloud.google.com/gemini-enterprise-agent-platform/agents), [Microsoft Agent Framework orchestration](https://learn.microsoft.com/en-us/agent-framework/workflows/orchestrations/), and [OpenAI Agents SDK provider integration](https://openai.github.io/openai-agents-js/extensions/ai-sdk/) | Establish representative provider and framework choices. Framework affordances and compatibility depend on the language and service version. |
| 07–09 | [MCP 2026-07-28](https://modelcontextprotocol.io/specification/2026-07-28), [MCP authorization](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization), [A2A specification](https://a2a-protocol.org/latest/specification/), and [ChatGPT plugin quickstart](https://developers.openai.com/plugins/build/app-quickstart) | Establish tool and remote-agent protocols, authorization requirements and the ChatGPT integration surface. Check supported versions, account features and permissions in each lab. |
| 09 | [OWASP MCP security guidance](https://cheatsheetseries.owasp.org/cheatsheets/MCP_Security_Cheat_Sheet.html) | Map defensive controls to tool trust boundaries and test that fixture requests cannot bypass enforcement. |
| 10–11 | [Temporal workflow definitions](https://docs.temporal.io/workflow-definition) and [OpenTelemetry GenAI conventions](https://opentelemetry.io/docs/specs/semconv/gen-ai/gen-ai-agent-spans/) | Distinguish recorded workflow replay from nondeterministic model calls and trace the version and maturity of telemetry conventions. |
| 11–12 | [Anthropic's agent evaluation practice](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) and [OpenAI trace grading](https://developers.openai.com/api/docs/guides/trace-grading) | Ground task, trial, grader and environmental outcome distinctions. Compare both process and result and reproduce the project's own quality and cost measurements. |
| 12 | [Google Cloud agent platform engineering role](https://www.google.com/about/careers/applications/jobs/results/76801598340113094-staff-software-engineer-ai-agent-platform-google-cloud-business-platform) | An example of a staff-level role for calibrating design, delivery and technical leadership outcomes. Hiring expectations vary by team and role. |
| Runtime | [Node.js releases](https://nodejs.org/en/about/previous-releases) and [TypeScript releases](https://github.com/microsoft/TypeScript/releases) | Establish LTS and stable compiler options at proposal time. Record actual compatibility with locked dependencies after implementation. |
| Reference model | [OpenAI GPT-6.2 Sol model reference](https://developers.openai.com/api/docs/models/gpt-6.2-sol) | Confirms the initial model's documented tool use and limits. Actual endpoint access and run-level behavior remain live checks. |

### Implementation order after approval

Register the live track index first. Proceed through Domains 01–12 in order, one leaf and affected indexes per unit, with the evidence recorded before its commit. Use domain-specific JavaScript references in addition to the initial calibration. The engine/host sample informs model/harness distinctions, sparse arrays informs observable contrasts among orchestration modes, and promise chaining informs traceable transitions and failure propagation. Every teaching leaf includes the required Common confusion, Performance note and Mentor note sections, then Cross-links when needed. Run each executable example in its declared environment and record simulated and live checks with their actual scope.

## [2026-12-01 00:17] Session 2 — Implement the approved curriculum

- Status: IN PROGRESS
- Context read: Complete root PROMPT.md, AGENTS.md, README.md, .tutorial/WORKFLOW.md, .tutorial/QUALITY.md, the tutorial-continue skill and AgentEngineering/LOG.md. Verified revision 1 against commit 5a353927 and confirmed the track has only a proposal log on disk. The track index, domain indexes and teaching files are absent.
- Plan: Phase: EXECUTION. First publish the track index and the root entry. Then implement all 83 outcomes from revision 1 in Domains 01–12 in their recorded order. Each leaf and affected indexes are verified, logged and committed before the next unit.
- Approval: Approved in the 2026-12-01 user turn, which explicitly approves revision 1, starts Agent and Harness Engineering in the same order and directs completion of the full program. The user also explicitly directs the program to use several practical projects and requests a ChatGPT/OpenAI-only example that assigns GPT models and reasoning effort based on task, difficulty and feedback.
- Done: Recovered the approved proposal and registered the track in the root catalog as track 39, before Mentor Capstone.
- Decisions: Exercise the approved outcomes with a read-only order or support assistant (01–03), a documentation/CI review skill on a disposable repository (04–05), a support triage queue (06), GPT-only routing with task and feedback-based effort escalation (07–08), the native and cross-provider Think Tank (08), a durable document review service (09–10), and a comparative evaluation suite and operational case study (11–12). Keep the ChatGPT-native controls distinct from the programmatic Responses API policy. Use local fixtures for repeatable checks and identify any live checks separately. These exercise contexts preserve the approved sequence and outcomes.
- Files touched: README/AgentEngineering/LOG.md, README/AgentEngineering/README.md and root README.md.
- Links fixed / added: Root catalog to track index, track index to curriculum log and back to the catalog.
- Verification: Verified clean starting Git state and proposal commit 5a353927. Index targets exist and a targeted PowerShell navigation check and git diff --check passed. Node.js reports v24.22.3. Verified the baseline against the [Node.js LTS table](https://nodejs.org/en/about/previous-releases) and [TypeScript releases](https://github.com/microsoft/TypeScript/releases/tag/v7.0.2).
- 01.1.1 Model workflow agent and harness. Done. Files and links: 01 Foundations and a first agent/sections/1. Control and responsibilities/1.1. Model workflow agent and harness.md | 01 Foundations and a first agent/README.md | README.md. Verification: Markdown heading, index promise and relative-link checks passed. Node.js v24.22.3 executed the extracted JavaScript and passed all assertions for the verified, denied and unsupported traces and two actual local lookups. No network model or tool was used. Decisions and sources: [OpenAI agent architecture](https://developers.openai.com/api/docs/guides/agents) establishes runtime ownership, [Anthropic agent patterns](https://www.anthropic.com/research/building-effective-agents) inform workflow control, and [OpenAI harness case study](https://openai.com/index/harness-engineering/) informs observable evidence. IT Vocabulary AI 4.1 owns terminology. JavaScript Fundamentals 1.2 supplies the boundary-driven teaching pattern.
- 01.1.2 Choosing a workflow or agent. Done. Files and links: 01 Foundations and a first agent/sections/1. Control and responsibilities/1.2. Choosing a workflow or agent.md | 01 Foundations and a first agent/README.md. Verification: Markdown heading, index promise and relative-link checks passed. Node.js v24.22.3 executed the JavaScript fixture and asserted policy lookup, missing orders, clarification, denied action and planner call counts. Decisions and sources: [Anthropic's engineering patterns](https://www.anthropic.com/research/building-effective-agents) inform the control choice and [evaluation practice](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) informs acceptance criteria. JavaScript Async 13.5.2 offers the structure-by-dependencies comparison.
- 01.2.1 ChatGPT Work Codex and API setup. Done. Files and links: 01 Foundations and a first agent/sections/2. First execution/2.1. ChatGPT Work Codex and API setup.md | 01 Foundations and a first agent/README.md. Verification: Heading, index promise and relative-link checks passed. Node.js v24.22.3 ran the fixture response and empty output assertions using the file-independent self-test. A local codex --version reported 0.171.0-alpha.13.2, and the API key variable was absent. Live Work, authenticated Codex and API exercises require their own observed runs and were not claimed as executed. Decisions and sources: [Codex quickstart](https://learn.chatgpt.com/docs/quickstart?setup=app), [authentication](https://learn.chatgpt.com/docs/auth), [environment documentation](https://learn.chatgpt.com/docs/environments/modes), [permissions](https://learn.chatgpt.com/docs/agent-approvals-security), and [API output docs](https://developers.openai.com/api/docs/guides/migrate-to-responses) establish access and response boundaries. JavaScript Fundamentals 3.2 supplies the environment-first teaching pattern.
- 01.2.2 First TypeScript agent with one tool. Done. Files and links: 01 Foundations and a first agent/sections/2. First execution/2.2. First TypeScript agent with one tool.md | 01 Foundations and a first agent/README.md. Verification: Heading, index promise and relative-link checks passed. Node.js v24.22.3 executed the extracted TypeScript with native stripping and asserted the correct artifact, event order, denied call, inaccurate output and exact lookup count. Compiler checking and live provider execution were not run for this fixture. Decisions and sources: [Responses function calling](https://developers.openai.com/api/docs/guides/function-calling) establishes call correlation, [Node runtime TypeScript docs](https://nodejs.org/docs/latest-v24.x/api/typescript.html) define the checked execution mode, and [Agents SDK testing](https://openai.github.io/openai-agents-js/guides/testing/) corroborates the scripted-model test strategy. JavaScript Async 13.3.2 supplies the trace-and-failure progression.
- 01.2.3 Diagnose the first failed run. Done. Files and links: 01 Foundations and a first agent/sections/2. First execution/2.3. Diagnose the first failed run.md | 01 Foundations and a first agent/README.md. Verification: Heading, index promise and relative-link checks passed. Node.js v24.22.3 executed four trace cases, asserted the exact stage for each, and verified three tool attempts. Decisions and sources: [OpenAI trace grading](https://developers.openai.com/api/docs/guides/trace-grading) and [Anthropic eval engineering](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) inform observations and failure attribution. JavaScript Error Handling 15.1.2 supplies the source-error boundary. IT Vocabulary API 07.5.1 owns idempotency.
- 01.3.1 Foundations boundaries. Done. Files and links: 01 Foundations and a first agent/sections/3. Overlaps to avoid/3.1. Foundations boundaries.md | 01 Foundations and a first agent/README.md. Verification: Heading, index promise and relative-link checks passed. Reviewed both handoff cases against the observed boundaries. The assessment consists of reading and a handoff exercise and has no executable sample. Decisions and sources: The linked IT Vocabulary and TypeScript lessons own their prerequisite material. JavaScript Fundamentals 6.1 and IT Vocabulary AI 6.1 supply the teaching pattern of routing work to its actual owner. Domain 01 source-backed execution and trace examples supply the cases.
- 02.1.1 Instruction scope and precedence. Done. Files and links: 02 Context and tools/sections/1. Instructions and context/1.1. Instruction scope and precedence.md | 02 Context and tools/README.md | README.md. Verification: Heading, index promise and relative-link checks passed after repairing the cross-domain relative path. Node.js v24.22.3 executed the locale, preserved evidence and tool permission assertions. Decisions and sources: [OpenAI Model Spec](https://model-spec.openai.com/2025-12-18.html), [Codex instruction discovery](https://learn.chatgpt.com/docs/agent-configuration/agents-md), and [Responses conversation state](https://developers.openai.com/api/docs/guides/conversation-state) establish distinct instruction boundaries. JavaScript Scopes 4.2.1 supplies the source tracing pattern.
- 02.1.2 Context budgets and source selection. Done. Files and links: 02 Context and tools/sections/1. Instructions and context/1.2. Context budgets and source selection.md | 02 Context and tools/README.md. Verification: Heading, index promise and relative-link checks passed. Node.js v24.22.3 verified the selected source order, byte cap, failure when required context does not fit, and UTF-8 versus string-length contrast. Decisions and sources: [OpenAI token counting](https://developers.openai.com/api/docs/guides/token-counting) establishes request-aware counting and [reasoning limits](https://developers.openai.com/api/docs/guides/reasoning) establish output accounting. [Anthropic context engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) motivates bounded selection. JavaScript JSON 16.1.2 supplies the measurable payload comparison.
- 02.1.3 Retrieval citations and memory. Done. Files and links: 02 Context and tools/sections/1. Instructions and context/1.3. Retrieval citations and memory.md | 02 Context and tools/README.md. Verification: Heading, index promise and relative-link checks passed. Node.js v24.22.3 verified the current policy, rejection of stale/wrong/out-of-scope/missing evidence, and deletion of a preference with the policy unchanged. Decisions and sources: [OpenAI retrieval](https://developers.openai.com/api/docs/guides/retrieval) and [file search](https://developers.openai.com/api/docs/guides/tools-file-search) establish filters and source identifiers. IT Vocabulary AI 3.2 owns retrieval terminology. JavaScript Collections 9.1.2 informs the explicit delete-and-read observation.
- 02.2.1 Tool and output schemas. Done. Files and links: 02 Context and tools/sections/2. Tools and structured results/2.1. Tool and output schemas.md | 02 Context and tools/README.md. Verification: Heading, index promise and relative-link checks passed. Node.js v24.22.3 executed the checks for malformed syntax, invalid shape, invalid identifiers and source-backed versus unsupported status. Decisions and sources: [OpenAI strict function calling](https://developers.openai.com/api/docs/guides/function-calling), [Structured Outputs](https://developers.openai.com/api/docs/guides/structured-outputs), and [JSON Schema object reference](https://json-schema.org/understanding-json-schema/reference/object) establish the schema boundaries. JavaScript JSON 16.1.1 informs isolating syntax failures from later checks.
- 02.2.2 Tool state and authority. Done. Files and links: 02 Context and tools/sections/2. Tools and structured results/2.2. Tool state and authority.md | 02 Context and tools/README.md. Verification: Heading, index promise and relative-link checks passed. Node.js v24.22.3 verified the draft, denied call with unchanged state, applied write and stale replay. Decisions and sources: [OpenAI approval interruptions](https://openai.github.io/openai-agents-js/guides/human-in-the-loop/) and [MCP tool interaction](https://modelcontextprotocol.io/specification/2026-07-28/server/tools) provide concrete enforcement points. JavaScript JSON 16.5.1 supplies the state-versus-copy contrast by example. IT Vocabulary 13.2.1 and 07.5.1 own authorization and idempotency.
- 02.2.3 Context compaction and provenance. Done. Files and links: 02 Context and tools/sections/2. Tools and structured results/2.3. Context compaction and provenance.md | 02 Context and tools/README.md. Verification: Heading, index promise and relative-link checks passed. Node.js v24.22.3 ran the checkpoint simulation and asserted retained citation and permissions, access loss, reduced serialized size and detection of a missing source. Decisions and sources: [OpenAI compaction](https://developers.openai.com/api/docs/guides/compaction) establishes opaque continuation items, and [Anthropic's long-running harness](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents) motivates explicit handoff artifacts. JavaScript JSON 16.2.1 supplies the retained-data exercise pattern.
- 02.3.1 Context and tool boundaries. Done. Files and links: 02 Context and tools/sections/3. Overlaps to avoid/3.1. Context and tool boundaries.md | 02 Context and tools/README.md. Verification: Heading, index promise and relative-link checks passed. Reviewed the mixed evidence and authorization exercise against the tested examples and its stated outcomes. This synthesis has no executable sample. Decisions and sources: The linked IT Vocabulary owners keep the independent retrieval, schema and access concepts. JavaScript JSON 16.9.1 supplies the practical boundary-map approach and Domain 02 exercises supply observed contrasts.
- 03.1.1 Observe decide act and stop. Done. Files and links: 03 Agent loops and harness internals/sections/1. The execution loop/1.1. Observe decide act and stop.md | 03 Agent loops and harness internals/README.md | README.md. Verification: Heading, index promise and relative-link checks passed. Node.js v24.22.3 ran the TypeScript fixture with native type stripping and verified complete, bounded, unsupported and denied outcomes plus an invalid limit. No compiler or provider was invoked. Decisions and sources: [OpenAI Agents SDK runner lifecycle](https://openai.github.io/openai-agents-js/guides/running-agents/) and [Anthropic agent patterns](https://www.anthropic.com/research/building-effective-agents) establish the execution and stopping structure. JavaScript Async 13.3.2 offers the transition trace and TypeScript unions 07.1.2 owns tagged types.
- 03.1.2 Streaming tool result mapping and output validation. Done. Files and links: 03 Agent loops and harness internals/sections/1. The execution loop/1.2. Streaming tool result mapping and output validation.md | 03 Agent loops and harness internals/README.md. Verification: Heading, index promise and relative-link checks passed. Node.js v24.22.3 consumed asynchronous fixture streams, reconstructed two interleaved calls, rejected missing completion and malformed JSON, and matched the two tool observations to their IDs. Decisions and sources: [Responses function streaming](https://developers.openai.com/api/docs/guides/function-calling) establishes the item, argument and call identifiers. [Responses streaming](https://developers.openai.com/api/docs/guides/streaming-responses) establishes typed events. JavaScript Iterables 10.4.2 informs the pull replay example.
- 03.1.3 Planning verification and repair loops. Done. Files and links: 03 Agent loops and harness internals/sections/1. The execution loop/1.3. Planning verification and repair loops.md | 03 Agent loops and harness internals/README.md. Verification: Heading, index promise and relative-link checks passed. Node.js v24.22.3 executed the release-note fixture and verified repaired acceptance, repeated draft termination and budget exhaustion. Decisions and sources: [Anthropic's evaluator-optimizer pattern](https://www.anthropic.com/research/building-effective-agents) motivates feedback and [agent evaluation practice](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) supports the actual artifact check. JavaScript Testing 20.4.2 supplies the deterministic failure discipline.
- 03.2.1 Deadlines retries and cancellation. Done. Files and links: 03 Agent loops and harness internals/sections/2. Runtime controls/2.1. Deadlines retries and cancellation.md | 03 Agent loops and harness internals/README.md. Verification: Heading, index promise and relative-link checks passed. Node.js v24.22.3 ran the transient retry, blocked a retry with a deterministic expired clock, and exercised actual cancellation of the local timer, verifying cleanup. Decisions and sources: [DOM AbortSignal](https://dom.spec.whatwg.org/#interface-AbortSignal) supplies the runtime model and [Amazon's engineering case study](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) supplies retry and backoff trade-offs. JavaScript Testing 20.4.2 supplies the clock test seam and TypeScript Async 18.2.2 owns the cancellation contract.
- 03.2.2 Budget accounting and deterministic replay. Done. Files and links: 03 Agent loops and harness internals/sections/2. Runtime controls/2.2. Budget accounting and deterministic replay.md | 03 Agent loops and harness internals/README.md. Verification: Heading, index promise and relative-link checks passed. Node.js v24.22.3 verified admission on three independent limits, actual usage and overrun settlement, zero dispatch for denied steps and reproduction of the decision on fixture replay. Decisions and sources: [OpenAI reasoning usage](https://developers.openai.com/api/docs/guides/reasoning) and [input counting](https://developers.openai.com/api/docs/guides/token-counting) establish accounting fields. [Temporal workflow definitions](https://docs.temporal.io/workflow-definition) establishes the replay versus external-effects distinction. JavaScript Testing 20.3.1 supplies the injection and observation strategy.
- 03.2.3 Small harness design review. Done. Files and links: 03 Agent loops and harness internals/sections/2. Runtime controls/2.3. Small harness design review.md | 03 Agent loops and harness internals/README.md. Verification: Heading, index promise and relative-link checks passed. Node.js v24.22.3 verified equal answers and tool counts for the status-only and policy cases. SDK behavior is a source-backed design comparison, with no executable SDK verification claimed for this lesson. Decisions and sources: [OpenAI agent architectures](https://developers.openai.com/api/docs/guides/agents) and [Agents SDK orchestration](https://openai.github.io/openai-agents-js/guides/multi-agent/) identify execution owners. JavaScript Collections 9.5.1 supplies the choice-by-requirement comparison pattern. IT Vocabulary 16.5.1 owns decision records.
- 03.3.1 Runtime boundaries. Done. Files and links: 03 Agent loops and harness internals/sections/3. Overlaps to avoid/3.1. Runtime boundaries.md | 03 Agent loops and harness internals/README.md. Verification: Heading, index promise and relative-link checks passed. Reviewed both trace interpretations, the evidence needed for reconciliation and the linked contract owners. This synthesis has no executable sample. Decisions and sources: The linked JavaScript, TypeScript and IT Vocabulary owners preserve event ordering, cancellation and repetition contracts. JavaScript Async 13.9.1 supplies the boundary-map approach and Domain 03 supplies the local observed examples.
- 04.1.1 Skill versus prompt hook tool and agent. Done. Files and links: 04 Skill engineering and repository harnesses/sections/1. Skill design/1.1. Skill versus prompt hook tool and agent.md | 04 Skill engineering and repository harnesses/README.md | README.md. Verification: Heading, index promise and relative-link checks passed. Inspected the three design cases against supported skill and hook responsibilities. This choice exercise has no executable sample. Decisions and sources: [OpenAI skill building](https://learn.chatgpt.com/docs/build-skills), [Codex hooks](https://learn.chatgpt.com/docs/hooks), and [agent architecture](https://developers.openai.com/api/docs/guides/agents) establish the host concepts. JavaScript Collections 9.5.1 informs the compare-by-contract presentation. CODEX_USAGE.md is the repository's existing skill usage guide.
- 04.1.2 SKILL.md metadata and progressive disclosure. Done. Files and links: 04 Skill engineering and repository harnesses/sections/1. Skill design/1.2. SKILL.md metadata and progressive disclosure.md | 04 Skill engineering and repository harnesses/README.md. Verification: Heading, index promise, local links and constrained skill frontmatter checks passed. Node.js v24.22.3 executed checker self-tests and read two actual temporary files, verifying output and process codes 0 and 1. Host installation and model activation were not exercised in this unit. Decisions and sources: [Agent Skills specification](https://agentskills.io/specification) and [OpenAI skill building](https://learn.chatgpt.com/docs/build-skills) establish package shape and loading. [OpenAI skill eval practice](https://developers.openai.com/blog/eval-skills) informs positive and adjacent checks. The local tutorial skill provides an example of a short procedure with linked references.
- 04.1.3 Skill invocation and distribution. Done. Files and links: 04 Skill engineering and repository harnesses/sections/1. Skill design/1.3. Skill invocation and distribution.md | 04 Skill engineering and repository harnesses/README.md. Verification: Heading, index promise and relative-link checks passed. Node.js v24.22.3 used Codex CLI 0.171.0-alpha.13.2 App Server initialize and skills/list against a disposable skill directory. The sandboxed attempt stopped on a permissions diagnostic, then approved local execution returned an enabled docs-review entry with no discovery errors. No hosted activation or paid model call was made. Decisions and sources: [OpenAI skill loading, distribution and invocation policy](https://learn.chatgpt.com/docs/build-skills), [Codex App Server discovery](https://learn.chatgpt.com/docs/app-server), and [skill eval practice](https://developers.openai.com/blog/eval-skills) establish separate checks. JavaScript Testing 20.3.1 motivates testing the observable stage and the local .codex README shows real repository wiring.
- 04.2.1 AGENTS.md as a repository map. Done. Files and links: 04 Skill engineering and repository harnesses/sections/2. Repository operations/2.1. AGENTS.md as a repository map.md | 04 Skill engineering and repository harnesses/README.md. Verification: Heading, index promise and relative-link checks passed. Verified the expected command inputs, scope and both expected fixture outcomes by comparing the documented procedure with the executable checker already tested in 04.1.2. The two-session hosted instruction-selection exercise was not run. Decisions and sources: [Codex instruction discovery](https://learn.chatgpt.com/docs/agent-configuration/agents-md) establishes root-to-current-directory lookup and same-directory overrides. [OpenAI harness engineering](https://openai.com/index/harness-engineering/) supplies the repository map practice. JavaScript Modules 14.5.3 informs the use of explicit locations and entry points.
- 04.2.2 Headless Codex hooks and CI checks. Done. Files and links: 04 Skill engineering and repository harnesses/sections/2. Repository operations/2.2. Headless Codex hooks and CI checks.md | 04 Skill engineering and repository harnesses/README.md. Verification: Heading, index promise and relative-link checks passed. Node.js v24.22.3 executed the valid, empty summary, invalid findings and malformed JSON cases. Local Codex CLI 0.171.0-alpha.13.2 help exposed the documented flags. Hosted model review, installed hooks and remote CI execution were not run. Decisions and sources: [Codex non-interactive mode](https://learn.chatgpt.com/docs/non-interactive-mode) establishes CLI artifacts and [Codex hooks](https://learn.chatgpt.com/docs/hooks) establishes lifecycle handlers. [GitHub workflow syntax](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax) and JavaScript Testing 20.5.2 inform the independent gate.
- 04.2.3 Skill evaluation and upgrades. Done. Files and links: 04 Skill engineering and repository harnesses/sections/2. Repository operations/2.3. Skill evaluation and upgrades.md | 04 Skill engineering and repository harnesses/README.md. Verification: Heading, index promise and relative-link checks passed. Node.js v24.22.3 exercised the recorded baseline and candidate, identified activation/process/report regressions separately and detected a missing run. Decisions and sources: [OpenAI skill eval engineering](https://developers.openai.com/blog/eval-skills) provides distinct process and artifact criteria and [OpenAI evaluation guidance](https://developers.openai.com/api/docs/guides/evaluation-best-practices) motivates neighboring cases and recorded results. JavaScript Testing 20.1.2 supplies the controllable case structure.
- 04.3.1 Skill and repository boundaries. Done. Files and links: 04 Skill engineering and repository harnesses/sections/3. Overlaps to avoid/3.1. Skill and repository boundaries.md | 04 Skill engineering and repository harnesses/README.md. Verification: Heading, index promise and relative-link checks passed. Reviewed local and hosted transfer cases and their expected evidence. This synthesis has no executable sample. Decisions and sources: [Agent Skills specification](https://agentskills.io/specification) and [host skill building](https://learn.chatgpt.com/docs/build-skills) establish the portability and discovery distinction. JavaScript Modules 14.9.1 provides the canonical ownership pattern.
- 05.1.1 Agent subagent agent-as-tool and handoff. Done. Files and links: 05 Multi-agent patterns and team coordination/sections/1. Roles and orchestration patterns/1.1. Agent subagent agent-as-tool and handoff.md | 05 Multi-agent patterns and team coordination/README.md | README.md. Verification: Heading, index promise and relative-link checks passed. Node.js v24.22.3 verified the two final owners and rejected excess context in the local fixture. No live delegation ran. Decisions and sources: [Native subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents), [SDK agent orchestration](https://openai.github.io/openai-agents-js/guides/multi-agent/) and [handoffs](https://openai.github.io/openai-agents-js/guides/handoffs/) establish runtime ownership. JavaScript Async 13.5.2 supplies the compare-by-control approach.
- 05.1.2 Sequential concurrent and supervisor patterns. Done. Files and links: 05 Multi-agent patterns and team coordination/sections/1. Roles and orchestration patterns/1.2. Sequential concurrent and supervisor patterns.md | 05 Multi-agent patterns and team coordination/README.md. Verification: Heading, index promise and relative-link checks passed. Node.js v24.22.3 verified starts after snapshot selection, both worker starts before completion, and complete, optional failure and required failure outcomes. Decisions and sources: [SDK orchestration](https://openai.github.io/openai-agents-js/guides/multi-agent/) and [Anthropic workflow patterns](https://www.anthropic.com/research/building-effective-agents) inform topology. [ECMAScript Promise.allSettled](https://tc39.es/ecma262/multipage/control-abstraction-objects.html#sec-promise.allsettled) anchors join ordering and JavaScript Async 13.4.1 provides the canonical example.
- 05.1.3 Role and artifact contracts. Done. Files and links: 05 Multi-agent patterns and team coordination/sections/1. Roles and orchestration patterns/1.3. Role and artifact contracts.md | 05 Multi-agent patterns and team coordination/README.md. Verification: Heading, index promise and relative-link checks passed. Node.js v24.22.3 verified the matching artifact plus stale revision, missing evidence, unexpected edits and mismatch between declared and observed effects. Decisions and sources: [Native worker prompts](https://learn.chatgpt.com/docs/agent-configuration/subagents) and [Anthropic's research case study](https://www.anthropic.com/research/multi-agent-research-system) establish scoped delegation practices. [SDK context management](https://openai.github.io/openai-agents-js/guides/context/) distinguishes local and model-visible inputs. JavaScript JSON 16.5.2 informs explicit payload contracts.
- 05.2.1 Independent review and synthesis. Done. Files and links: 05 Multi-agent patterns and team coordination/sections/2. Collaborative workflows/2.1. Independent review and synthesis.md | 05 Multi-agent patterns and team coordination/README.md. Verification: Heading, index promise and relative-link checks passed. Node.js v24.22.3 verified selection from a current approved source, citation deduplication, preserved dissent and both unresolved outcomes. Decisions and sources: [Anthropic's first-hand multi-agent research design](https://www.anthropic.com/research/multi-agent-research-system) supports independent search and evidence-bearing synthesis. JavaScript Collections 9.2.2 supplies the deduplication pattern and Domain 02 establishes source scoping.
- Next steps: Implement 05.2.2 Repository isolation and integration.
