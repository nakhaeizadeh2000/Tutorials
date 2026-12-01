# Git and GitHub track log

This is a new track proposal. No curriculum is approved and no lessons or
published indexes exist. Session timestamps use Asia/Tehran.

## [2026-10-21 16:07] Session 1 — Propose the complete Git and GitHub track

- Status: PARTIAL
- Context read: Complete `PROMPT.md`, `AGENTS.md`, `.tutorial/WORKFLOW.md`,
  `.tutorial/QUALITY.md`, `.codex/skills/tutorial/SKILL.md` and root `README.md`.
  The requested `git` resolves to root row 4, Git & GitHub; use `README/Git`.
  This directory, its LOG, track README, domain indexes and lessons were absent.
  No deleted-track history was used to recover or invent a curriculum.
  Read JavaScript's track index, Fundamentals index and the three calibration
  leaves listed below. Read IT Vocabulary's version-control domain index,
  repository/staging leaf, integration/review leaf and boundary leaf.
- Plan: Phase: PROPOSAL. Research and record curriculum revision 1 for the full
  track, with ordered domains, sections, unit outcomes, prerequisites, canonical
  owners, assessments and source evaluation. Present the complete domain/section
  overview with this detailed log; close PARTIAL at the curriculum approval gate.
- Approval: pending; curriculum revision 1. The user's `$tutorial git` invocation
  authorizes proposal work, not implementation of an unseen curriculum.
- Done: Verified the starting working tree and staging area were clean and the
  track absent; completed repository overlap research and JavaScript calibration.
  Opened and committed this log in `da01e4cd`. Recorded the complete researched
  revision 1 proposal: 15 justified domains and 143 ordered leaf outcomes, plus
  prerequisites, assessments, boundaries, source evaluation and execution checks.
  No implementation units are complete.
- Decisions: Current official install page reports Git 2.56.0 on 2026-10-21.
  Installed Git is 2.53.0; reading 2.56 documentation does not constitute running
  it. The complete source map and ordered plan follow below. No delegation,
  lessons, published indexes or external service mutations. Approval remains pending.
- Files touched: Created `README/Git/LOG.md` as the track's first file.
- Links fixed / added: Five precise existing relative navigation links in this
  log plus selected external research links; root row 4 remains Planned.
- Verification: `git rev-parse --show-toplevel` returned
  `/home/kartal/privateProjects/Tutorials`; `git status --short` and
  `git diff --cached --name-only` returned no changes before opening this log.
  `git --version` returned `git version 2.53.0`. `rg` identified existing Git
  vocabulary coverage; there is no existing procedural Git track. A Python
  structural check passed: all 143 unit IDs unique and in contiguous section/leaf
  order, all 15 domains end with Overlaps to avoid, all five relative links resolve,
  `README/Git` contains only this log and root row 4 remains Planned.
  `git diff --check` passed. Read the proposal against the quality guide for
  prerequisites, current-topic integration, separate advanced subjects, practical
  assessment and reuse boundaries. No lesson examples or hosted integrations have
  been run; those checks are execution work after approval.
- Next steps: Phase PROPOSAL, revision 1, awaiting explicit user approval or edits.
  Present the complete ordered domain/section overview and detailed log, commit
  this PARTIAL checkpoint, and wait. All 143 implementation units remain pending;
  do not author lessons, publish indexes or register a live root link yet.

### JavaScript calibration read in full

- `README/JavaScript/01 Fundamentals and Mental Model/README.md`: sequence
  prerequisites and daily use before internals; give concrete learning promises.
- `README/JavaScript/01 Fundamentals and Mental Model/sections/1. What JavaScript is/1.2. Engines runtimes and hosts V8 SpiderMonkey JavaScriptCore Node Deno Bun.md`:
  distinguish neighboring concepts through observable examples; transfer to
  Git versus hosting and repository versus working tree.
- `README/JavaScript/08 Arrays/sections/2. Holes sparsity and length/2.1. Holes vs undefined sparse arrays and empty slots.md`:
  vary one condition and compare results; transfer to staged versus unstaged
  contents and reset modes. Do not copy self-corrections or stale performance claims.
- `README/JavaScript/13 Async Event Loop and Promises/sections/3. Promises core/3.2. Chaining then catch finally and error propagation.md`:
  trace state transitions and failure propagation; transfer to merge, rebase,
  interrupted operations and recovery. Do not copy historical runtime claims.

### Curriculum revision 1 — pending approval

**Scope and audience.** Build Git and GitHub competence from a first local
repository to maintaining, investigating and teaching substantial collaborative
projects. A reader needs basic computer/file familiarity, not prior Git expertise,
a programming language or an account for the local lessons. Domain 01 teaches the
small command-line prerequisite rather than requiring the unbuilt Linux track.
Use ordinary text projects initially; later examples supply complete tiny programs
and test commands when program behavior matters. This is the full-track proposal.

**Baseline.** Git 2.56.0, verified against the official install page and tagged
release notes on 2026-10-21. GitHub.com documentation is a service snapshot on that
date, not a Git release number. Git LFS's official site currently lists 3.8.0;
verify its exact installed version and current release again at its teaching unit.
GitHub CLI, filter-repo, shell and signing-tool versions likewise need explicit
verification at use. The current Linux workspace has Git 2.53.0. No 2.56 example
has been run during proposal work. At execution, obtain a separate current Git
binary for version-specific demonstrations without replacing the system binary;
record the actual test matrix and any unsupported platform or service checks.

**Teaching vehicle.** Commands run in newly created disposable repositories
outside this tutorial checkout. Basic examples use Bash on Linux and macOS, with
Git Bash as the documented Windows route and explicit notes for filesystem,
permission, editor, credential and line-ending differences. Do not imply Bash
commands are native PowerShell. Use repository-local synthetic identities and
temporary configuration for labs. Two clones plus a local bare remote make
distributed races reproducible without GitHub. Hosted exercises use a learner's
disposable repository; authorship does not authorize changing this user's live
repositories, permissions, credentials, rules or releases.

**Current features belong in their owners.** Integrate contemporary configuration
and data-model guidance from the outset. Cover conflict staging with `add
--resolved`, merged-branch cleanup, current bisect reset options, the `refs`
toolbox, configured hooks, worktree-aware configuration, partial clone and
maintenance in their topical lessons with version labels. GitHub rulesets, merge
queues and immutable releases belong in governance, automation and releases.
`git history` remains experimental in the 2.56 release notes and is excluded from
stable workflows; explain that status only if it helps a reader assess the tool.
There is no catch-up domain for features already stable at initial publication.

**Boundaries.** Teach portable Git first, then GitHub as the principal hosted
collaboration example. GitLab/Bitbucket differences may clarify portable versus
host-specific behavior, but full alternative-host courses, GUI product manuals,
Git implementation in C, complete server deployment, enterprise identity setup,
cloud deployment, package-manager internals and a general CI/CD platform course
are outside this proposal. GitHub Pages, project planning, licenses and supply-chain
evidence receive the bounded treatment needed by a repository maintainer, with
precise routes to existing owners. Paid or organization-only capabilities require
eligibility notes and supplied evidence packets when live access is unavailable.

**Order and units.** The identifiers below are stable proposal unit IDs. A row is
one teaching leaf, implemented and committed independently with affected ancestor
indexes. Domain prefixes are proposed folder names; section titles and leaf titles
give the full intended ordering. Leaf filenames receive their `M.k.` prefix and
`.md` extension. Main numbered promises will be expanded from these outcomes at
implementation. Every row, including synthesis and boundaries, must contain the
required Common confusion, Performance note and Mentor note sections in order,
followed by Cross-links where useful. These rows are plans, not links to absent
lessons. Do not manufacture placeholder files or register the root link now.

#### 01 Foundations and a Reproducible Git Environment

Purpose: establish an observable local workflow before collaboration. The
boundary keeps account setup and advanced storage details out of a beginner's
first successful commit. Prerequisites: computer/file familiarity only.

| Unit | Section | Planned leaf and observable outcome |
|---|---|---|
| G01-1.1 | 1. Tools and environment | Git and hosting in the development workflow — distinguish recording, sharing, review and deployment through a small project; reuse existing vocabulary. |
| G01-1.2 | 1. Tools and environment | Install Git and verify the environment — identify the executable/version, open help and configure a usable editor and pager on each documented platform. |
| G01-1.3 | 1. Tools and environment | Command-line essentials for isolated Git labs — create and inspect text files, quote paths, read exit status and keep exercises outside real work. |
| G01-2.1 | 2. Repository setup | Initialize and inspect a repository — choose an explicit initial branch, locate repository metadata through Git and distinguish a normal checkout from a bare repository. |
| G01-2.2 | 2. Repository setup | Configuration scopes identity and effective settings — inspect origins and precedence, use local identity and separate author metadata from authentication. |
| G01-3.1 | 3. First complete workflow | Record inspect and change a first snapshot — run status, add, commit, diff and show; explain precisely which contents were recorded using the existing three-state vocabulary. |
| G01-3.2 | 3. First complete workflow | Explain and reproduce a local change — solve a staged-then-edited file task, diagnose missing identity/editor failures and justify the next command. |
| G01-4.1 | 4. Overlaps to avoid | Boundaries of setup and the local mental model — route definitions to IT Vocabulary, deliberate staging to 02, branch operations to 03 and object storage to 12. |

#### 02 Deliberate Changes and Reviewable Commits

Purpose: turn edited files into intentional, inspectable changes. Prerequisite:
01. This domain owns day-to-day file selection and snapshot preparation; later
history analysis asks different questions about already recorded work.

| Unit | Section | Planned leaf and observable outcome |
|---|---|---|
| G02-1.1 | 1. Selecting project contents | Tracked untracked ignored and removed paths — add/remove/rename deliberately, explain directory tracking and distinguish Git pathspecs from shell expansion. |
| G02-1.2 | 1. Selecting project contents | Ignore rules and troubleshooting — use repository, local and global exclusions, negation and check-ignore; stop tracking a generated file without claiming its past is erased. |
| G02-2.1 | 2. Preparing the index | Whole-file and partial staging — select hunks, split a mixed edit and inspect the staged result without unintentionally including other work. |
| G02-2.2 | 2. Preparing the index | File content edge cases during staging — handle deletion, executable-bit changes, symlinks and intent-to-add; recognize when content filters need domain 10. |
| G02-3.1 | 3. Reviewing and recording | Compare working index and committed contents — read diff endpoints, context, binary indicators and whitespace checks; explain an empty comparison correctly. |
| G02-3.2 | 3. Reviewing and recording | Commit scope messages and metadata — build coherent commits, explain why and limitations, use trailers and distinguish author from committer without treating a convention as a Git requirement. |
| G02-3.3 | 3. Reviewing and recording | Inspect the result with log show and basic graph views — verify recorded files and parent relationships and avoid relying on terminal colors or fixed object IDs. |
| G02-4.1 | 4. Applied synthesis | Review a mixed working tree before committing — produce two justified commits and an evidence-based handoff; diagnose accidental generated files and staged-but-untested contents. |
| G02-5.1 | 5. Overlaps to avoid | Boundaries of snapshot preparation — distinguish local selection from recovery in 04, shared updates in 05 and detailed historical queries in 07. |

#### 03 Branches Merges Conflicts and Worktrees

Purpose: manage simultaneous lines of work and verify their integration. Requires
01–02. Worktrees are introduced as an application of branch state; their storage
layout is deferred to 12.

| Unit | Section | Planned leaf and observable outcome |
|---|---|---|
| G03-1.1 | 1. Branch state | Create switch rename and delete branches — predict which reference moves, handle dirty-tree refusal and check merged status before cleanup, including current cleanup options. |
| G03-1.2 | 1. Branch state | Detached and unborn HEAD in practice — inspect earlier work, preserve a new detached commit and distinguish an uncreated branch from a missing commit. |
| G03-2.1 | 2. Integrating histories | Fast-forward and merge commits — construct both graph shapes, select an integration policy and inspect parents and combined contents. |
| G03-2.2 | 2. Integrating histories | Resolve content and path conflicts — inspect base/ours/theirs, handle modify-delete and rename cases, stage intended paths including add --resolved where supported, continue or abort. |
| G03-2.3 | 2. Integrating histories | Verify semantic integration and reuse resolutions — expose a clean text merge that fails behavior; use rerere with review and explain strategy versus strategy-option consequences. |
| G03-3.1 | 3. Concurrent checkouts | Worktree lifecycle and shared state — add/list/move/lock/remove worktrees, identify shared references and separate indexes, and explain same-branch checkout restrictions. |
| G03-3.2 | 3. Concurrent checkouts | Worktree configuration and interruption workflow — isolate a hotfix without stashing unfinished work, inspect effective worktree settings and clean up safely. |
| G03-4.1 | 4. Applied synthesis | Integrate a feature while delivering a hotfix — resolve a meaningful conflict, preserve unfinished changes and justify merge checks through a review/interview scenario. |
| G03-5.1 | 5. Overlaps to avoid | Boundaries of branches and integration — route undo decisions to 04, replay to 06, team policies to 09 and repository layout to 12. |

#### 04 Undo Recovery and Interrupted Work

Purpose: choose a repair from the state that must be preserved. Requires 01–03.
Teach before pushing or rewriting shared history; distinguish recovery of recorded
objects from preservation of never-recorded files.

| Unit | Section | Planned leaf and observable outcome |
|---|---|---|
| G04-1.1 | 1. Working-tree corrections | Restore and unstage selected contents — choose source and destination explicitly, recover a tracked file and preserve unrelated staged/unstaged changes. |
| G04-1.2 | 1. Working-tree corrections | Preview cleanup and protect untracked work — distinguish clean from restore, inspect ignored files and demonstrate deletion only in disposable fixtures. |
| G04-2.1 | 2. Recorded-history corrections | Reset modes and their preservation boundaries — compare soft, mixed and hard results, path-limited reset and ORIG_HEAD through measured state tables. |
| G04-2.2 | 2. Recorded-history corrections | Revert commits and merge results — create a compensating change, choose merge mainline deliberately and explain why future merges can surprise after a merge revert. |
| G04-3.1 | 3. Finding and preserving work | Recover commits through reflogs and rescue references — inspect a lost tip before creating a rescue branch; explain local logging, expiry, reachability and recovery limits. |
| G04-3.2 | 3. Finding and preserving work | Stash selected work and recover conflicts — compare apply/pop, staged and untracked options, stash inspection and when a temporary branch is clearer. |
| G04-3.3 | 3. Finding and preserving work | Diagnose an interrupted operation — identify merge/rebase/cherry-pick state, use continue/abort/quit appropriately and avoid compounding an unknown state. |
| G04-4.1 | 4. Recovery assessment | Recover a damaged checkout without losing new edits — select a repair from evidence, explain irrecoverable inputs and reject a blind hard-reset alias in a mentor review. |
| G04-5.1 | 5. Overlaps to avoid | Boundaries of local recovery — distinguish shared ref repair in 05–06, repository corruption/backups in 14 and service/data rollback outside Git. |

#### 05 Remotes Authentication and Distributed Collaboration

Purpose: reason about several repositories and update races without a hosting UI.
Requires 01–04. Basic authentication belongs here; account governance belongs in
08 and automation token policy in 11.

| Unit | Section | Planned leaf and observable outcome |
|---|---|---|
| G05-1.1 | 1. Repository relationships | Clone remote URLs and tracking configuration — build two clones and a bare remote, inspect remotes and distinguish a remote name from branch upstream configuration. |
| G05-1.2 | 1. Repository relationships | Fetch refspecs and stale remote-tracking references — predict which local names change, inspect FETCH_HEAD, prune deliberately and handle remote default-branch changes. |
| G05-1.3 | 1. Repository relationships | Multiple remotes forks and triangular workflows — choose fetch and push destinations explicitly and synchronize a contributor clone without confusing origin and upstream. |
| G05-2.1 | 2. Exchanging work | Push destinations and non-fast-forward rejection — publish a branch, read rejection output and preserve another clone's update instead of forcing past it. |
| G05-2.2 | 2. Exchanging work | Pull as an explicit integration choice — compare fetch plus merge/rebase and fast-forward-only policy, including divergent and dirty-state cases. |
| G05-2.3 | 2. Exchanging work | Coordinated rewritten updates and explicit leases — simulate two writers and background fetch; check expected remote IDs, explain lease limits and recover rejected updates. |
| G05-3.1 | 3. Access and diagnosis | HTTPS SSH credential helpers and identity — distinguish commit metadata from account access, verify the intended host, manage keys/tokens without embedding secrets and diagnose permission failures. |
| G05-3.2 | 3. Access and diagnosis | Transport and remote failures — separate network, authentication, authorization, branch policy and missing-object problems with scoped diagnostic evidence. |
| G05-4.1 | 4. Collaboration assessment | Resolve a two-clone integration race — preserve both developers' intended changes, verify graph/content and explain why stale ahead/behind counts are insufficient. |
| G05-5.1 | 5. Overlaps to avoid | Boundaries of remote collaboration — separate transport from GitHub review in 08, protocol internals in 12 and credential incidents in 14. |

#### 06 History Editing and Patch Workflows

Purpose: revise a change series deliberately after recovery and remote update
rules are understood. Requires 01–05. Reuse the recovery owner rather than
reprinting reset/reflog instructions in every example.

| Unit | Section | Planned leaf and observable outcome |
|---|---|---|
| G06-1.1 | 1. Replay and relocation | Rebase selected changes onto a new base — trace old/new commits, handle conflicts and skipped or empty changes and explain ours/theirs during replay. |
| G06-1.2 | 1. Replay and relocation | Rebase onto and preserve graph intent — choose the correct range with --onto, assess --rebase-merges and --update-refs and avoid relocating unrelated commits. |
| G06-2.1 | 2. Preparing a change series | Amend and interactive rebase — reword/reorder/drop/edit with a rescue reference and verify the resulting series before sharing. |
| G06-2.2 | 2. Preparing a change series | Split squash fixup and autosquash — separate a mixed commit, retain necessary explanation and run meaningful checks at revised boundaries. |
| G06-2.3 | 2. Preparing a change series | Review revised series with range-diff — compare versions, identify unintended semantic changes and explain why equal final trees do not settle review intent. |
| G06-3.1 | 3. Transferring changes | Cherry-pick and backport individual changes — handle dependencies, conflict/empty cases and provenance trailers without assuming the selected patch is independently correct. |
| G06-3.2 | 3. Transferring changes | Apply patches and preserve commit metadata with am — compare diff/apply with format-patch/am, inspect a patch series and rehearse contribution without sending real mail. |
| G06-4.1 | 4. History-editing assessment | Rework a reviewed feature and backport a fix — preserve behavior, document commit mappings and justify rewriting versus adding a follow-up commit. |
| G06-5.1 | 5. Overlaps to avoid | Boundaries of history editing — route local rescue to 04, publication races to 05, release policy to 09 and repository-wide filtering to 14. |

#### 07 History Investigation and Regression Diagnosis

Purpose: turn history into testable explanations. Requires 01–06. This is the
owner of historical query semantics; 02 owns basic pre-commit inspection.

| Unit | Section | Planned leaf and observable outcome |
|---|---|---|
| G07-1.1 | 1. Selecting history | Revision expressions ancestry and merge bases — resolve parent selectors and names, verify selected commits and distinguish first-parent from all-parent traversal. |
| G07-1.2 | 1. Selecting history | Two-dot and three-dot for log and diff — draw selected commit sets, compare endpoints versus merge-base differences and interpret a GitHub PR comparison. |
| G07-1.3 | 1. Selecting history | Path history renames and simplification — investigate a moved file with log --follow and full-history options; explain rename inference and absent-looking history. |
| G07-2.1 | 2. Locating a cause | Search history with grep pickaxe and blame — find a behavior change, inspect context, handle ignored formatting revisions and avoid using blame as fault attribution. |
| G07-2.2 | 2. Locating a cause | Manual and automated bisect — declare good/bad observations, implement a deterministic predicate, use skip correctly and restore state including current reset options. |
| G07-2.3 | 2. Locating a cause | Bisect limits and semantic regression — diagnose flaky tests, unbuildable commits, non-monotonic behavior and merge-sensitive regressions without declaring the first reported commit a complete explanation. |
| G07-3.1 | 3. Historical evidence | Diff algorithms context and review limits — compare whitespace/move views and merge diffs, inspect raw contents and explain what a convenient view hides. |
| G07-3.2 | 3. Historical evidence | Explain a regression through an evidence packet — connect selected commits, tests, release ranges and remaining uncertainty; distinguish correlation from the causal defect. |
| G07-4.1 | 4. Investigation assessment | Find and explain a seeded regression — reproduce a failure, automate the search, verify a repair and give a reasoned interview answer beyond naming bisect. |
| G07-5.1 | 5. Overlaps to avoid | Boundaries of history investigation — separate provenance interpretation from workflow records in 09, performance measurement in 13 and non-Git runtime debugging owners. |

#### 08 GitHub Contributions Review and Governance

Purpose: perform and review hosted collaboration while retaining the underlying
Git model. Requires 01–07. Hosted instructions name date, account/role conditions
and feature eligibility instead of presenting every capability as universally free.

| Unit | Section | Planned leaf and observable outcome |
|---|---|---|
| G08-1.1 | 1. Hosting and access | Repository creation visibility and collaborator access — choose an appropriate sandbox, connect a local project and inspect personal versus organization permission boundaries. |
| G08-1.2 | 1. Hosting and access | GitHub CLI and web workflows — authenticate with appropriate scope, inspect repositories/issues/PRs and explain which operations mutate a hosted resource. |
| G08-2.1 | 2. Contributor workflow | Issues branches forks and a first pull request — choose base/head correctly, produce a focused proposal and synchronize a fork without conflating PR creation with Git pull. |
| G08-2.2 | 2. Contributor workflow | Review a pull request and respond to feedback — inspect current-head changes and tests, distinguish comments from blocking requests and update the review after new commits. |
| G08-2.3 | 2. Contributor workflow | Merge squash rebase and update-branch choices — predict resulting history and effects on later contributions, close/revert a proposal and verify which revision was integrated. |
| G08-3.1 | 3. Governance and enforcement | Branch protections rulesets and bypass policy — reason about layered rules, force-push restrictions and eligibility; inspect enforcement evidence rather than assuming configuration proves it. |
| G08-3.2 | 3. Governance and enforcement | CODEOWNERS required reviews and status checks — configure ownership/review expectations, handle stale approval and required-check mistakes and distinguish routing from enforcement. |
| G08-3.3 | 3. Governance and enforcement | Merge queues and combined-change checks — explain why individually green PRs can fail together, follow queued revisions and connect required checks to the merge_group event owner in 11. |
| G08-4.1 | 4. Project communication | README contribution guides templates and repository community — write reproducible reports, document local checks and place license/security/conduct policy with appropriate owners. |
| G08-4.2 | 4. Project communication | Issues projects discussions and documentation publishing — choose a bounded planning/documentation workflow, connect issues to changes and explain Pages/Wiki visibility and publication boundaries. |
| G08-5.1 | 5. Review assessment | Review and integrate a realistic contributor change — diagnose base/head, missing checks and stale feedback; supply constructive comments and a justified merge decision. |
| G08-6.1 | 6. Overlaps to avoid | Boundaries of hosted collaboration — keep Git mechanics in 03–07, release decisions in 09, workflow execution in 11 and organizational project management outside this track. |

#### 09 Team History Policies and Release Maintenance

Purpose: choose workflows from delivery and maintenance needs, then maintain
release records. Requires 01–08. This is the owner of release-branch policy and
Git/GitHub release mechanics; compatibility vocabulary stays in IT Vocabulary.

| Unit | Section | Planned leaf and observable outcome |
|---|---|---|
| G09-1.1 | 1. Team policy | Trunk-based feature-branch and release-branch workflows — compare feedback speed, supported versions and integration risk; justify a policy rather than prescribe one universal graph. |
| G09-1.2 | 1. Team policy | Backport and hotfix maintenance across versions — track dependency and conflict differences, select supported targets and prevent duplicate or missing fixes. |
| G09-2.1 | 2. Version records | Lightweight annotated and signed tags — create/inspect/push/verify deliberately, explain mutable Git names and coordinate mistakes without silently moving a published version. |
| G09-2.2 | 2. Version records | Commit and tag signing trust decisions — use a declared SSH or GPG setup, verify signer expectations and distinguish cryptographic validity, platform badges and review quality. |
| G09-2.3 | 2. Version records | Describe versions and assemble release notes — select the correct range, use describe and changelog evidence, and reuse SemVer explanations while documenting project-specific compatibility policy. |
| G09-3.1 | 3. Published releases | GitHub releases assets and immutable releases — stage a draft, distinguish tag/source archive/build asset and inspect publication/attestation constraints without equating them to deployment. |
| G09-3.2 | 3. Published releases | Correct a bad release and communicate recovery — assess revert, replacement release and withdrawn artifact options; preserve consumer evidence and separate source recovery from external data rollback. |
| G09-4.1 | 4. Release assessment | Maintain two supported versions through a hotfix — justify policy, backport with tests, prepare a release packet and critique a misleading rollback claim. |
| G09-5.1 | 5. Overlaps to avoid | Boundaries of release maintenance — separate Git state, compatibility definitions, artifact verification, package publication and operational deployment responsibilities. |

#### 10 Repository Composition Portability and Large Assets

Purpose: manage project contents that exceed ordinary text editing. Requires
01–09. Monorepo application architecture belongs to the later Unified Architecture
track; this domain owns Git-level composition and byte transformations.

| Unit | Section | Planned leaf and observable outcome |
|---|---|---|
| G10-1.1 | 1. Portable contents | Attributes line endings encodings and normalization — choose repository policy, inspect effective attributes and avoid accidental mass rewrites across Windows/macOS/Linux. |
| G10-1.2 | 1. Portable contents | Case sensitivity permissions symlinks and filenames — reproduce platform-sensitive checkouts and distinguish what Git records from filesystem behavior. |
| G10-1.3 | 1. Portable contents | Diff merge and clean-smudge filters — trace stored versus checked-out contents, assess custom driver trust and diagnose a non-idempotent transformation. |
| G10-2.1 | 2. Repository composition | Submodules gitlinks and pinned dependencies — clone/init/update recursively, distinguish superproject and nested commits and verify required commits are obtainable. |
| G10-2.2 | 2. Repository composition | Change synchronize and remove submodules — update URLs/branches deliberately, handle nested dirty state and resolve a submodule pointer conflict with both repository histories. |
| G10-2.3 | 2. Repository composition | Compare submodules subtrees vendoring and one repository — select a composition policy, preserve attribution/history needs and explain operational trade-offs through a small integration. |
| G10-3.1 | 3. Binary and large-file workflows | Git LFS pointers content and retrieval — configure declared file types, commit attributes, inspect missing content and distinguish LFS availability from Git object availability. |
| G10-3.2 | 3. Binary and large-file workflows | LFS migration locking and storage trade-offs — rehearse migration, inspect binary collaboration/locking limits and plan hosting/storage costs without making unmeasured speed promises. |
| G10-4.1 | 4. Composition assessment | Repair a cross-platform repository onboarding failure — diagnose normalized text, a pinned submodule and an LFS pointer, then prove a fresh checkout can run the supplied project. |
| G10-5.1 | 5. Overlaps to avoid | Boundaries of repository composition — separate partial/sparse checkout in 13, repository history extraction in 14 and package/workspace/application architecture owners. |

#### 11 Git Automation and GitHub Actions

Purpose: automate repository decisions with explicit inputs, failure semantics and
trust boundaries. Requires 01–10. Teach the shell/YAML fragments used here in place;
this does not require the future DevOps or Linux tracks.

| Unit | Section | Planned leaf and observable outcome |
|---|---|---|
| G11-1.1 | 1. Reliable local automation | Script Git with stable output and explicit revisions — use porcelain/NUL output, quoting, exit status and verified refs; avoid parsing human-oriented log/status text. |
| G11-1.2 | 1. Reliable local automation | Hooks configuration invocation and enforcement limits — compare hook directories and configured hooks, inspect effective events and parallelism restrictions, and test a rejection without bypassing policy. |
| G11-1.3 | 1. Reliable local automation | Aliases templates and reproducible repository checks — build understandable helpers, distinguish shell aliases from Git commands and test the staged snapshot rather than unrelated working files. |
| G11-2.1 | 2. Actions execution model | Workflows events jobs steps and runners — create a complete minimal check, explain YAML/context syntax and identify the actual event revision and checked-out contents. |
| G11-2.2 | 2. Actions execution model | Pull-request push and merge-group checks — configure appropriate triggers, inspect required-check names and reproduce missing, skipped or wrongly scoped checks. |
| G11-2.3 | 2. Actions execution model | Matrices dependencies concurrency and reusable workflows — control fan-out and cancellation, share a bounded workflow and diagnose a failure without hiding it behind retries. |
| G11-3.1 | 3. Data and trust boundaries | Checkout depth caches artifacts and retention — fetch enough history/tags for the operation, distinguish a reusable cache from evidence and diagnose a version calculation from shallow history. |
| G11-3.2 | 3. Data and trust boundaries | Tokens secrets permissions and untrusted contributions — constrain credentials, avoid context/shell injection and privileged execution of untrusted PR contents, and pin external actions appropriately. |
| G11-3.3 | 3. Data and trust boundaries | Runners environments and release automation boundaries — compare hosted/self-hosted trust, reusable-workflow permissions and protected release steps; explain short-lived identity without implementing a cloud deployment. |
| G11-4.1 | 4. Hosted integrations | GitHub API pagination rate limits and webhooks — write a scoped read-only CLI/API report, handle failure/retry deliberately and validate a signed webhook against local fixtures. |
| G11-5.1 | 5. Automation assessment | Build and review a repository change gate — prove a failing change is rejected, identify the revision tested and critique an unsafe fork workflow using local and hosted evidence separately. |
| G11-6.1 | 6. Overlaps to avoid | Boundaries of repository automation — distinguish developer convenience from enforced rules, GitHub execution from general CI/CD architecture and workflow artifacts from release evidence in 09. |

#### 12 Git Objects References and Protocols

Purpose: explain mechanisms after their observable workflows are familiar.
Requires 01–11. Domain 01's model is only the orientation; this is the owner of
physical storage, plumbing and protocol reasoning.

| Unit | Section | Planned leaf and observable outcome |
|---|---|---|
| G12-1.1 | 1. Object storage | Blobs trees commits and annotated-tag objects — inspect and construct a tiny history with plumbing, explain content addressing and verify what does and does not contribute to an object ID. |
| G12-1.2 | 1. Object storage | Loose objects packs deltas and reachability — inspect an actual pack and distinguish logical snapshots from storage compression and graph reachability. |
| G12-1.3 | 1. Object storage | Object formats and interoperability — inspect SHA-1/SHA-256 repositories, avoid fixed ID-length assumptions and verify client/host format compatibility rather than infer it from hashing support. |
| G12-2.1 | 2. References and checkout state | Reference namespaces symbolic refs and transactions — inspect/update refs through supported APIs, use current refs commands and expected-old-value checks and avoid hand-editing storage files. |
| G12-2.2 | 2. References and checkout state | Ref storage files packed refs and reftable — compare storage approaches and supported migration/verification tools, including concurrency/worktree limits. |
| G12-2.3 | 2. References and checkout state | Index stages stat data and linked-worktree layout — inspect conflict entries and per-worktree metadata, distinguish cached filesystem information from committed objects and explain a .git file. |
| G12-3.1 | 3. Exchanging objects | Fetch and push negotiation over Git protocols — trace advertised refs, wanted/have objects and pack transfer in a local lab and distinguish transport authentication from object exchange. |
| G12-3.2 | 3. Exchanging objects | Shallow boundaries and promisor objects — explain missing ancestry versus deferred object retrieval and the server capabilities needed before applying the workflows in 13. |
| G12-4.1 | 4. Mechanism assessment | Construct and explain a commit without porcelain — inspect the resulting snapshot and graph, explain duplicate-content reuse and answer internals questions with observed objects. |
| G12-5.1 | 5. Overlaps to avoid | Boundaries of Git internals — route user workflows to their earlier owners, scale measurements to 13 and corruption/backup actions to 14; exclude implementing Git itself. |

#### 13 Repository Scale Performance and Maintenance

Purpose: select an optimization from measured repository costs. Requires 01–12.
Separate smaller working trees, smaller transfers and shorter history; none is a
universal substitute for the others.

| Unit | Section | Planned leaf and observable outcome |
|---|---|---|
| G13-1.1 | 1. Diagnose before optimizing | Measure repository shape and command cost — use size/object counts and Trace2, declare dataset/cache/platform conditions and locate filesystem, graph, transfer or server bottlenecks. |
| G13-1.2 | 1. Diagnose before optimizing | Read cloning and indexing case studies critically — reproduce a bounded comparison and explain why historical client/server timings are not universal present-day guarantees. |
| G13-2.1 | 2. Reduce the work requested | Sparse checkout cone mode and sparse index — configure a focused checkout, verify materialized/index contents and diagnose commands or tools that expand the working set. |
| G13-2.2 | 2. Reduce the work requested | Partial shallow and full clone trade-offs — measure initial and later work, test offline/history limitations and choose independently for developers and CI. |
| G13-2.3 | 2. Reduce the work requested | Filesystem monitor untracked cache and index tuning — inspect platform support, compare measured status cost and verify cache correctness assumptions and invalidation. |
| G13-3.1 | 3. Maintain repository structures | Commit graphs Bloom filters bitmaps and multi-pack indexes — connect each structure to the query it can accelerate and validate on a declared repository rather than enable everything blindly. |
| G13-3.2 | 3. Maintain repository structures | Scheduled maintenance garbage collection and pruning — inspect tasks and retention, distinguish repacking from deleting unreachable data and avoid racing writers or destroying recovery evidence. |
| G13-4.1 | 4. Scale assessment | Optimize a slow repository with a reproducible report — establish a baseline, change one cause, record cold/warm and later-fetch costs and justify remaining limitations. |
| G13-5.1 | 5. Overlaps to avoid | Boundaries of repository performance — distinguish Git tooling cost from application runtime, storage-policy decisions in 10 and incident recovery in 14. |

#### 14 Repository Security Backups and Migration

Purpose: operate on the repository's integrity and custody rather than only its
current checkout. Requires 01–13. Security topics here are Git/repository-specific;
application security and enterprise infrastructure remain outside the track.

| Unit | Section | Planned leaf and observable outcome |
|---|---|---|
| G14-1.1 | 1. Trust and exposure | Repository trust configuration and executable surfaces — inspect hooks, filters, ownership/safe.directory and submodule URLs; avoid broad trust overrides and separate downloaded content from approved execution. |
| G14-1.2 | 1. Trust and exposure | Credential exposure and history-removal decisions — revoke/rotate first, inventory forks/clones/caches and distinguish removing text from revoking access or proving all copies erased. |
| G14-2.1 | 2. Integrity and recovery copies | Verify object integrity and diagnose missing data — use fsck and healthy copies in a disposable corruption lab, preserve evidence and distinguish missing promisor content from repository damage. |
| G14-2.2 | 2. Integrity and recovery copies | Bundles mirrors backups and restore drills — specify what each copy includes, preserve configuration/untracked/LFS/submodule needs separately and prove a fresh restore works. |
| G14-3.1 | 3. History and repository migration | Plan and verify a filter-repo rewrite — analyze first, rehearse on a fresh disposable clone, map changed IDs/refs and inspect removed and retained content; explain why filter-branch is a poor default. |
| G14-3.2 | 3. History and repository migration | Split combine and move repositories — extract a bounded component history, preserve relevant branches/tags and coordinate remotes, access, pull-request records and consumers after a host move. |
| G14-3.3 | 3. History and repository migration | Coordinate cutover without reintroducing old history — choose freeze/rollback criteria, reconcile collaborators and verify both source refs and external content stores after migration. |
| G14-4.1 | 4. Operations assessment | Rehearse a leaked dummy credential and repository cutover — preserve a restorable copy, perform a scoped rewrite, verify fresh clones and write an honest incident/migration handoff. |
| G14-5.1 | 5. Overlaps to avoid | Boundaries of repository operations — route everyday recovery to 04, transport identity to 05, releases to 09 and organization-wide incident response to its actual owner. |

#### 15 Integration Expert Judgment and Mentor Practice

Purpose: assess substantial unfamiliar work and teach the reasoning. Requires
01–14. These leaves integrate existing owners rather than introduce another
collection of unrelated commands. Each project supplies a setup, acceptance
criteria, explained solution and review rubric.

| Unit | Section | Planned leaf and observable outcome |
|---|---|---|
| G15-1.1 | 1. Master projects | Integrate independent changes under an urgent release — solve a multi-clone/worktree feature-and-hotfix scenario with a semantic conflict, a backport and verified release contents. |
| G15-1.2 | 1. Master projects | Reproduce and repair a failing contributor pipeline — investigate stale refs, shallow history and an unsafe event choice, then deliver a justified change gate and evidence packet. |
| G15-1.3 | 1. Master projects | Migrate a growing repository without losing reproducibility — select a composition/asset/scale strategy, rehearse cutover and validate source and required external contents from a fresh environment. |
| G15-2.1 | 2. Expert judgment | Defend a team Git policy from constraints — compare integration, review, support and recovery alternatives; respond to changed constraints and identify when evidence cannot settle a preference. |
| G15-2.2 | 2. Expert judgment | Investigate an unfamiliar history and challenge claims — explain a graph, missing object, signature/review statement and performance claim using direct evidence and explicit limits. |
| G15-3.1 | 3. Mentoring and assessment | Teach state transitions and diagnose misconceptions — run a predict-observe-explain session, respond constructively to a learner's wrong model and design a targeted recovery exercise. |
| G15-3.2 | 3. Mentoring and assessment | Review repository practices and conduct a practical interview — assess real reasoning, provide actionable feedback and use worked answers/rubrics instead of command trivia. |
| G15-4.1 | 4. Overlaps to avoid | A continuing learning and ownership map — navigate precise canonical lessons, distinguish portable Git from service policy and plan later version deltas without duplicating the baseline. |

### Progression and assessment map

| Stage | Evidence required from this curriculum |
|---|---|
| Junior | 01–02: reproduce a first workflow, predict committed contents and explain file selection using actual comparisons. |
| Mid | 03–06: independently resolve an integration/recovery problem and exchange or revise a change without losing another writer's work. |
| Senior | 07–11: justify investigation, review, workflow, release and content-management choices with relevant tests and security/maintenance constraints. |
| Master | 15.1 projects: integrate several taught skills in unfamiliar scenarios; satisfy acceptance criteria and explain decisions and unsuccessful approaches. |
| Expert | 12–14 plus 15.2: reason from objects, refs, protocols, measurements and retention/custody limits; reject conclusions stronger than the evidence. |
| Mentor | Topic-specific Mentor notes throughout and 15.3: diagnose another person's model, adapt an exercise and provide review feedback that improves their next decision. |

The baseline reading order is domains 01 through 15, then section and leaf order
within each domain. Master projects deliberately follow the mechanisms and
operations domains because a complete solution can depend on those skills.
Every applied synthesis is a substantive lesson with explained criteria, likely
mistakes and reasoning, not an empty checklist. Interview reasoning appears in
the relevant assessments and the final practical interview; it is not a substitute
for executable work. All domains conclude with a real Overlaps to avoid leaf.

### Existing ownership and overlap decisions

The entire `README` tree was searched using `rg` for Git/review/recovery terms.
Broad `github` matches were mostly citations to language/tool repositories; a
second concept-focused search identified the existing vocabulary owner below.
No Git track, plan or lesson files were present before opening this log.

| Existing owner | Treatment in the proposed track |
|---|---|
| [Repository working-tree staging and commit vocabulary](<../ITVocabulary/11 Version Control Releases and Dependencies/sections/1. Change records/1.1. Repositories working trees staging commits and diffs.md>) | Read in full. Keep its definitions and small three-state illustration canonical. 01 gives only the contextual reminder needed for its first complete workflow; 02 adds deliberate selection, staged verification and reproducible mistakes. |
| [Integration and pull-request vocabulary](<../ITVocabulary/11 Version Control Releases and Dependencies/sections/2. Combining and reviewing work/2.1. Merges rebases conflicts and pull requests.md>) | Read in full. Reuse the distinction among graph operations, semantic conflicts, review and delivery. 03/06/08 teach actual operation lifecycles and policy choices. |
| [Version-control vocabulary boundaries](<../ITVocabulary/11 Version Control Releases and Dependencies/sections/6. Overlaps to avoid/6.1. Boundaries of collaboration and release vocabulary.md>) | Read in full. Preserve its distinction between source recovery and application/data rollback; do not rewrite this lesson during Git authorship. |
| [Version-control releases and dependencies index](<../ITVocabulary/11 Version Control Releases and Dependencies/README.md>) | Read in full. Provides precise conceptual owners for branch/remote, SemVer, support, dependency, signing/provenance and licensing vocabulary. Read those actual leaves before the corresponding implementation sections. |
| [JavaScript modules index](<../JavaScript/14 Modules and Code Organization/README.md>) | Existing navigation target discovered, not read as a prerequisite during proposal. Package loading and module semantics stay there; Git composition only manages repository content and references. |

Read additional relevant actual leaves before each section, including identity,
cryptographic vocabulary, artifact evidence and CI/delivery boundaries. A future
track may be mentioned as an ownership boundary, but never linked as an existing
prerequisite. No changes to JavaScript, TypeScript or IT Vocabulary are proposed.

### Research and compact source map

Consulted 2026-10-21. Entries describe the actual pages/excerpts inspected, not
a claim to have read whole books, every manual or an entire course. Primary
reference semantics take precedence over older teaching examples. Per-section
research, reproducible examples and current platform checks remain required at
implementation; the initial bibliography does not waive that work.

| Concepts or domains | Consulted source | Contribution and date/version | Corroboration or limitation |
|---|---|---|---|
| Baseline and current topics | [Git install](https://git-scm.com/install/) and [tagged 2.56 release notes](https://raw.githubusercontent.com/git/git/v2.56.0/Documentation/RelNotes/2.56.0.adoc) | Official current release listing; inspected user-facing changes, current stable topic placement and explicit experimental status. | 2.56.0 verified 2026-10-21; system binary is 2.53.0, so no current-version execution claim. |
| Coverage across the track | [Git reference](https://git-scm.com/docs) | Current command/guide categories exposed workflow, administration, patch and plumbing needs. | A reference taxonomy supplies coverage evidence, not a pedagogical order or proof every command needs a leaf. |
| Foundations, changes, release and internals coverage | [Pro Git contents](https://git-scm.com/book/en/v2) | Broad open-book scope across individual use, collaboration, tooling and internals. | Inspected contents, not the whole book. Second-edition origin is 2014 with online contributions; current manuals control release-sensitive behavior. |
| 04 reset mental model | [Pro Git Reset Demystified](https://git-scm.com/book/en/v2/Git-Tools-Reset-Demystified) | Inspected the three-state comparison, reset progression and path-specific distinction; useful causal teaching. | Its legacy checkout examples need current restore/switch counterparts; the index is not literally a tree object. Verify all operational cases in disposable repos. |
| 01, 12 and project outcomes | [MIT Missing Semester version control](https://missing.csail.mit.edu/2020/version-control/) | Inspected snapshot/graph explanations and the use of a model to explain commands; first-party course material. | 2020 source is a teaching input, not current platform policy. Do not generalize its SHA-1/branch-name examples or condensed pseudocode to all current formats. |
| Broad coverage cross-check | [roadmap.sh original Git and GitHub map PDF](https://roadmap.sh/pdfs/roadmaps/git-github.pdf) | Read the one-page topic map: local work, review, releases, hooks, hosted automation and advanced tooling. | The HTML page did not expose its diagram; PDF text was available. The map includes filter-branch/force-push topics that need correction and context; do not copy it as a recommended sequence. |
| 01–05, 12 mental model | [Julia Evans Inside .git](https://jvns.ca/blog/2024/01/26/inside-git/) | Original reproducible repository exploration; inspected object, reference, index and stale remote-tracking examples. Published 2024-01-26. | Loose-files illustration is not a universal storage layout; compare packed refs/reftable and current data-model guide. Avoid universal tag-reflog assumptions. |
| 01–07 learner confusion | [Julia Evans Confusing git terminology](https://jvns.ca/blog/2023/11/01/confusing-git-terminology/) | Original learner-question investigation; inspected index/cached wording, reset/revert/restore and remote-status ambiguities. Published 2023-11-01. | Useful for choosing contrasting examples; not authority that similarly named flags behave alike. Current references and experiments decide semantics. |
| 01 and 12 official model | [A data model for Git](https://jvns.ca/blog/2026/01/08/a-data-model-for-git/) and [gitdatamodel](https://git-scm.com/docs/gitdatamodel) | First-hand account of documentation work plus the resulting official object/ref/index/reflog explanation, inspected 2026-10-21. | Prefer the current published manual to the blog's then-future publication expectation. Manual grounds the model; author account explains the teaching gap. |
| 03 worktrees | [git-worktree](https://git-scm.com/docs/git-worktree) | Inspected lifecycle/options and shared versus per-worktree refs/configuration; supports the hotfix-with-unfinished-work scenario. | Operational reference, not evidence that every build tool supports concurrent checkouts. Test actual fixture and settings. |
| 05, 06 shared-history changes | [git-push](https://git-scm.com/docs/git-push) | Inspected explicit expected-value leases, background-fetch caveat and force-if-includes conditions. | Primary semantics anchor the proposed race experiment; a lease is not review or universal loss prevention. |
| 05 real practitioner question | [Stack Overflow force-with-lease defaults discussion](https://stackoverflow.com/questions/30542491/push-force-with-lease-by-default) | Read the question and relevant updated answer/comment excerpts about defaults, editor background fetch and later safeguards; traced the claim to Git documentation. | Community question discovery only. Current push manual, rather than votes/accepted status, validates behavior; an alias alone cannot establish intended remote state. |
| 06 replay and conflicts | [git-rebase](https://git-scm.com/docs/git-rebase) | Inspected replay roles, conflict sides, rerere, strategy distinctions and section structure for range/interactive work. | Explains why everyday ownership words mislead in rebase; verify precise flag combinations in the target binary. |
| 04, 13 recovery limits | [git-reflog](https://git-scm.com/docs/git-reflog) | Inspected local ref logging and distinct configurable reachable/unreachable entry expiration controls. | Defaults are not a guaranteed retention period for every object or checkout edit. Corroborate with current gc behavior in the actual retention unit. |
| 04 misconception candidate rejected | [DEV reflog recovery article](https://dev.to/saboorajat/git-reflog-the-undo-button-you-didnt-know-you-had-5078) | Read recovery examples and alias/retention claims. The immediate regret scenario is a useful exercise prompt. | Reject the blind hard-reset undo alias and fixed-time recovery promise. Reflog reference selection can be wrong and hard reset overwrites new edits; official reflog controls distinguish expiration cases. No technical recommendation is sourced solely to this article. |
| 08 governance | [GitHub rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets) | Inspected rules, layering/bypass concepts and plan/visibility requirements. | Service policy snapshot 2026-10-21; eligibility and configuration must be verified again at authorship, with a labeled packet if no live access. |
| 08, 11 integration gates | [GitHub merge queue](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-a-merge-queue) | Inspected queue eligibility, combined revisions and required merge_group-triggered checks. | Does not imply access in a personal sandbox. Keep local integration tests distinct from actual service queue runs. |
| 09 release custody | [GitHub immutable releases](https://docs.github.com/en/code-security/concepts/supply-chain-security/immutable-releases) | Inspected release asset/tag protection and release attestation boundaries. | Service snapshot 2026-10-21; a protected release record still does not prove deployment or program correctness. |
| 10 composition | [gitsubmodules](https://git-scm.com/docs/gitsubmodules) | Inspected gitlink, .gitmodules, independent storage and lifecycle distinctions. | Supports nested repository fixtures; it does not decide whether a project's architecture should use submodules. |
| 10 assets | [Git LFS official site](https://git-lfs.com/) | Inspected 3.8.0 listing, pointer model, tracked attributes and distinction between new tracking policy and conversion of prior history. | Extension and external object store are separate dependencies. Recheck version, hosting eligibility and runnable local/LFS integration before claiming checks pass. |
| 11 hooks | [git-hook](https://git-scm.com/docs/git-hook) | Inspected named hook configuration, event ordering/listing, parallel opt-in and events that remain serial. | Current configured hooks supplement directory hooks; older installed Git does not verify new interface behavior. |
| 11 hosted workflows | [GitHub workflow concepts](https://docs.github.com/en/actions/concepts/workflows-and-actions/workflows) and [secure use reference](https://docs.github.com/en/actions/reference/security/secure-use) | Inspected workflow revision selection, jobs/events, minimum permissions, injection/secret exposure and privileged untrusted-code risks. | Service-specific claims need live runs or explicit inspection-only labels; a YAML parse does not prove a hosted check ran. |
| 12 formats and refs | [git-init](https://git-scm.com/docs/git-init) and [git-refs](https://git-scm.com/docs/git-refs) | Inspected object/ref-format choices, supported ref operations and current migration constraints. | Do not repeat an old experimental label from archived init docs or infer remote format interoperability. Migration needs exclusive control and a rehearsed compatible fixture. |
| 13 scale evidence | [GitHub cloning behavior study](https://github.blog/open-source/git/git-clone-a-data-driven-study-on-cloning-behaviors/) | Inspected declared repositories, clone variants, client/server measurements and later-fetch trade-offs; published 2020-12-22, updated 2021-03-12. | First-hand engineering experiment supplies measurement design, not present-day universal speed multipliers. Current labs must measure their own data and server capabilities. |
| 14 history filtering | [filter-repo project](https://github.com/newren/git-filter-repo) and [Git filter-branch warning](https://git-scm.com/docs/git-filter-branch) | Inspected original tool scope, requirements/example and Git's own safety/performance warning; anchors the choice of filtering vehicle. | External tool version must be pinned/verified at use. Teaching extraction does not authorize rewriting the actual Tutorials history or a live remote. |
| 14 exposed secrets | [GitHub sensitive-data removal](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository) | Inspected revocation/rotation first, coordinated copies and rewrite side effects. | Synthetic dummy material only in labs; neither deleting a line nor rewriting one repository revokes a credential or erases all copies. |

Additional searches considered Medium/dev.to recovery explanations, specialist
learning paths and other engineering case studies. Only material actually opened
and evaluated is selected above; search snippets and inaccessible/full-course
content are not represented as read. The DEV example was read specifically to
evaluate a potential misconception, then rejected as a procedural authority.
The Stack Overflow discussion exposed a real question; primary docs settle its
technical claim. Relevant primary sources, original teaching and first-hand
engineering evidence together justify the domain boundaries and learning order.

### Execution and verification contract after approval

1. Record the actual user approval of revision 1 (or a new revision if changed),
   append an execution session and commit its opening. Do not edit this closed
   proposal session when execution begins.
2. Implement G01-1.1, then remaining rows in order. Include the first track/domain
   indexes and root link only with actual published content. Preserve all stable
   existing track paths. There are no lesson/index changes authorized yet.
3. Before each section, search the entire repository for overlap, read actual
   conceptual owners, select an appropriate JavaScript reference, refine research
   and record source/ownership decisions in the active execution entry.
4. For each leaf, run complete examples including intentional failure and repair
   in declared disposable environments; record versions, exact commands and actual
   outputs. Compare graph/content assertions rather than generated timestamps or
   fixed hashes. Protect the parent repository and unrelated working files.
5. Distinguish executed local Git labs, locally verified shell/program fixtures,
   static YAML/document inspection, and live GitHub/LFS/signing checks. Do not
   report a mocked event as a real service integration. If required access or a
   supported runtime is unavailable, preserve the source, record the precise
   outstanding check and limitation, and do not claim full completion.
6. Review comprehension, promises, prerequisites, realistic good/bad practices,
   correctness, performance limits and mentor depth. Check required numbered
   sections and existing precise cross-links, including synthesis/boundary leaves.
7. Verify numbering, filenames, changed relative links and any affected inbound
   links; update ancestor indexes truthfully. Immediately update the active LOG's
   Done/Files/Links/Verification and commit only that unit before advancing.
8. Final closure audits all approved outcomes, current-baseline navigation and
   per-unit evidence/commit history. No pushing, real mail, actual service release
   publication or unrelated track work is included in authorship authorization.

### Pending work and recovery pointer

- Phase: PROPOSAL; curriculum revision 1 complete as a planning artifact.
- Approval: PENDING. No execution unit, lesson or published index is complete.
- Remaining implementation: every unit G01-1.1 through G15-4.1 in the tables above.
- Next authorized action now: present the complete domain/section overview and
  this log, then await explicit user approval or curriculum edits. A later
  continue request alone cannot bypass this pending gate.

## [2026-10-22 08:16] Session 2 — Record approval and wait for the start instruction

- Status: PARTIAL
- Context read: Complete `PROMPT.md`, `AGENTS.md`, `.tutorial/WORKFLOW.md`,
  `.tutorial/QUALITY.md`, `.codex/skills/tutorial/SKILL.md`, root `README.md` and
  the complete Git LOG, reading truncated portions again in bounded chunks.
  Verified proposal commits `da01e4cd` and `98e7d514` against Git; `README/Git`
  still contains only this LOG. Track/domain indexes and teaching leaves remain
  absent. The prior closed proposal session is preserved unchanged.
- Plan: Phase: APPROVAL_RECORD. Record the user's explicit approval of curriculum
  revision 1 and standing approval for recommendations within this Git and GitHub
  track through completion. Execution state: WAITING_FOR_USER_START. Save this
  handoff without beginning research, setup or authorship for implementation.
- Approval: APPROVED; curriculum revision 1, all 15 domains and 143 planned units,
  plus subsequent recommendations within this track through its completion.
  Direct user evidence on 2026-10-22: "it and all recommendations in this track
  from now till end of track is approved by me. start when i tell you."
- Done: Recovered the concrete revision and verified that no lesson has started;
  recorded the approval and separate start condition. Opening committed in
  `ded37d31`; verified that the closed proposal is preserved byte-for-byte and
  all 143 planned units remain unchanged and unimplemented.
- Decisions: The user's standing approval explicitly covers future in-track
  recommendations, including curriculum refinements, additions and quality
  repairs. This is a track-specific user override of further approval gates for
  those recommendations; log their scope and reasoning as they arise rather than
  asking for the same approval again. It does not authorize another track or
  imply permission to change live external repositories/services. The user's
  instruction to await a start message takes precedence over the ordinary
  execute-after-approval step. Approval persists while execution waits. This
  entry supersedes the historical pending-approval statements in Session 1.
- Files touched: Appended this session only to `README/Git/LOG.md`.
- Links fixed / added: None. Root row 4 remains Planned.
- Verification: `git status --short` and `git diff --cached --name-only` were
  empty before this append. `git log -2 --oneline -- README/Git/LOG.md` identified
  the proposal commits. `rg --files README/Git` returned only the LOG.
  A Python check confirmed the entire `98e7d514` proposal remains an unchanged
  prefix, the 143 unit rows are unchanged, the explicit approval and wait condition
  are present, no lesson/index files were created and root `README.md` is unchanged
  from the proposal checkpoint. The opening commit's staged whitespace check passed.
  No lesson examples, implementation checks or hosted integrations were run.
- Next steps: WAITING_FOR_USER_START; revision 1 and future in-track
  recommendations are approved. Wait for the user's explicit start instruction.
  On that instruction, append an execution session carrying this approval forward,
  recover the full plan and verify current baseline/context, then begin G01-1.1
  and complete the track using the one-unit verification/log/commit loop. Do not
  ask for curriculum approval again or start any implementation work while waiting.

## [2026-11-30 12:16] Session 3 — Execute the approved Git and GitHub curriculum

- Status: DONE
- Context read: Complete PROMPT.md, AGENTS.md, shared WORKFLOW and QUALITY,
  tutorial-continue SKILL, root README and this complete LOG in bounded chunks.
  Recovered revision 1 and Session 2's standing approval from disk/Git. Read the
  JavaScript index, Fundamentals index and calibration lessons identified in
  Session 1; their pedagogy remains the comparison, not a factual authority.
  Git track/domain indexes and lessons are absent; there is no partial unit.
- Plan: Phase EXECUTION. Complete the entire approved revision 1 in its recorded
  order: all 143 unit rows G01-1.1 through G15-4.1 in Session 1, across all 15
  domains, including assessments, overlaps, ancestor navigation and verification.
  Begin G01-1.1 and commit each verified leaf/index/log unit before the next.
- Approval: APPROVED; carry forward the user's 2026-10-22 approval of the full
  curriculum and subsequent in-track recommendations. The user's 2026-11-30
  "continue" is the start instruction and releases WAITING_FOR_USER_START.
  No renewed curriculum gate is pending. Other tracks and live external service
  mutations remain outside authorship scope.
- Done: Recovery verified; no implementation unit completed at opening.
- Decisions: Official install listing checked 2026-11-30 reports Git 2.56.1,
  a patch advance from the proposed 2.56.0 baseline. Integrate current stable
  guidance into topical owners during initial authorship. System Git remains
  2.53.0 and Bash is 5.3.9 on Linux x86_64; obtain a separate current binary for
  current-version demonstrations and record the actual executed versions.
  Direct execution; no delegation was authorized. Existing vocabulary ownership
  and proposal boundaries carry forward; research is refined per section.
- Files touched: Appended this execution entry to README/Git/LOG.md.
- Links fixed / added: None at opening.
- Verification: Starting `git status --short` was empty; `rg --files README/Git`
  returned only LOG.md. Recent Git history matches the proposal and approval
  checkpoints through `3c827091`. No examples or hosted tests run at opening.
- Next steps: Commit opening; refine G01 section 1 sources/overlap, implement
  G01-1.1 with existing-content-only ancestor indexes, verify and commit, then
  advance in the complete approved order. Preserve closed Sessions 1 and 2.

### Session 3 unit evidence

Entries below record actual checks immediately after each unit, before advancing.

#### G01-1.1 — Git and hosting in the development workflow

- Done: Wrote the orientation and constructed opening-hours evidence exercise;
  created truthful domain/track indexes and linked the existing track from root.
- Research/decisions: Refined section 1 search for Git versus hosting/local
  recording. Read existing IT Vocabulary repository/staging and integration/PR
  leaves; definitions remain there. Reviewed official
  https://docs.github.com/en/get-started/using-git/about-git for hosting roles and
  https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F for local operations.
  Both checked 2026-11-30; avoid their overbroad full-copy/recovery generalizations.
  Revisited https://jvns.ca/blog/2023/11/01/confusing-git-terminology/ for ambiguity
  discovery and https://missing.csail.mit.edu/2020/version-control/ for model-first
  teaching; current official data model corroborates terms. JavaScript Engines,
  runtimes and hosts is the comparable distinction/diagnosis reference.
- Files touched: New G01-1.1 leaf, domain 01 README, Git README; root README row 4;
  this active LOG. No other track changed.
- Links fixed / added: Root → Git → domain → leaf and return links; precise
  existing vocabulary cross-links. Only one existing domain/leaf is indexed.
- Verification: The first Python link check failed because the new leaf used
  five parent steps instead of four for IT Vocabulary. Corrected all three
  targets and reran the link/heading check successfully before advancing.
  The initial unit commit was amended to retain one complete verified unit.
  The repeated check covers every relative link in root/Git Markdown and all
  seven numbered leaf sections, including required-section order; PASS.
  `git diff --check` passed. Read each index promise against the leaf and manually
  evaluated both packet variations and their explained answers. This is a
  constructed reading exercise, not an executed Git or hosted integration test.
- Remaining: 142 units beginning G01-1.2, then every later row in revision 1.

#### G01-1.2 — Install Git and verify the environment

- Done: Wrote platform installation routes, executable discovery/help diagnosis
  and usable editor/pager setup; indexed the actual leaf in domain 01.
- Research/decisions: Checked official install/windows, install/mac and
  install/linux pages plus git-var editor/pager precedence and git-help viewer
  behavior on 2026-11-30. Existing section-1 research carries forward; comparable
  JavaScript reference is Node.js essentials/version discipline, read in full.
  Installation recommendations come from current platform pages; no macOS or
  Windows execution claim. Links: https://git-scm.com/install/windows,
  https://git-scm.com/install/mac, https://git-scm.com/install/linux,
  https://git-scm.com/docs/git-var, https://git-scm.com/docs/git-help.
- Runtime: Initial separate-source-build attempt via Docker failed before image
  creation with registry HTTP 403; host has no compiler/make. Instead downloaded
  the package from the PPA explicitly recommended by Git's Linux page:
  https://ppa.launchpadcontent.net/git-core/ppa/ubuntu/pool/main/g/git/git_2.56.1-0ppa1~ubuntu26.04.1_amd64.deb
  and extracted it (no system installation) under /tmp/tutorial-git-runtime/current.
  Package version 1:2.56.1-0ppa1~ubuntu26.04.1; SHA-256
  ee76b41089719375621166135866a01ce54ff3d899a3ce85a2c2ee337b31b03f.
  Current binary reports 2.56.1. Test processes prepend its usr/bin and set
  GIT_EXEC_PATH to its usr/lib/git-core. System /usr/bin/git remains untouched.
- Files touched: New G01-1.2 leaf; domain 01 README; this active LOG.
- Links fixed / added: Domain entry, previous orientation and return navigation;
  current platform/reference URLs. No future lesson link published.
- Verification: Extracted and executed all three Bash fences with 2.56.1 and
  Bash 5.3.9; checked version, command list containing commit/status and exact
  nano/cat selection output: PASS. Ran nano 8.7.1 in a PTY, typed/saved/exited
  and read back `editor works`; initial filename prompt needed an additional
  carriage return, after which the actual save/read passed. Checked short init
  help exits 0 on this binary and installed code help documents --wait. All
  root/Git relative links and required-section numbering/order passed Python
  checks; `git diff --check` passed. Platform installs and GUI windows were not
  executed; they are labeled documentation guidance, not tested integrations.
- Remaining: 141 units beginning G01-1.3, then every later row in revision 1.

#### G01-1.3 — Command-line essentials for isolated Git labs

- Done: Wrote the Bash prerequisite with temporary folders, quoting, replacement
  versus append, deliberate failure and immediate exit-status interpretation.
- Research/decisions: Refined shell-prerequisite search and read existing files/
  locations and streams/exit-code vocabulary owners. Bash manual search content
  at https://www.gnu.org/software/bash/manual/bash.html supplied quoting,
  redirection and status semantics; a separate Quoting node request timed out,
  so no claim to have retrieved that node. Inspected Software Carpentry's original
  https://swcarpentry.github.io/shell-novice/03-create.html for staged filesystem
  practice; selected file-operation pedagogy, not a general shell curriculum.
  Relevant passages compared with Bash 5.3.9 execution. JavaScript holes versus
  undefined is the variation/observable-difference reference; its legacy engine
  performance claims were not transferred.
- Files touched: New G01-1.3 leaf, domain 01 README and this active LOG.
- Links fixed / added: Domain entry, prior environment lesson and two precise
  existing file/process vocabulary targets; all targets exist.
- Verification: `/tmp/tutorial-git-check.py <leaf>` executed both complete Bash
  fences in a temporary outer cwd with Bash 5.3.9. Observed generated path, original
  Sunday contents, intended two missing-path diagnostics, failure branch, replaced
  Sunday/appended Monday contents and read status 0. Required headings/numbering
  and every root/Git relative link passed. Reviewed promises and expected stdout
  against actual results; no repository operations or hosted tests implied.
- Remaining: 140 units beginning G01-2.1, then every later row in revision 1.

#### G01-2.1 — Initialize and inspect a repository

- Done: Wrote the first repository setup lab with explicit initial branch,
  unborn HEAD, nested-directory discovery, reinitialization and a bare repository.
- Research/decisions: Before section 2 searched the full README tree for init,
  bare repository, metadata and configuration coverage; the existing vocabulary
  owner remains canonical. Refined primary init documentation and inspected
  https://git-scm.com/docs/gitrepository-layout for .git-file/working-tree layout.
  Revisited https://jvns.ca/blog/2024/01/26/inside-git/ for observable metadata
  pedagogy, limiting its loose-file examples against current primary guidance.
  Checked 2026-11-30; comparable JavaScript Engines/runtimes/hosts distinguishes
  nearby kinds, and holes/undefined models the query/variation approach.
- Files touched: New G01-2.1 leaf, domain 01 README and this active LOG.
- Links fixed / added: Section-2 domain entry; existing Bash/vocabulary owners
  and return link. Future clone/worktree lessons remain prose-only guidance.
- Verification: Executed the complete Bash fence on Git 2.56.1/Bash 5.3.9.
  Observed ?? hours.txt, main, absent first commit, matching parent metadata paths,
  true/false work-tree/bare flags, preserved Sunday contents after reinit and
  intentional bare-status failure. Initial run warned that reinit ignored its
  repeated branch option; removed that redundant option and reran successfully.
  Only expected bare-status stderr remained. All root/Git relative links and
  numbered required headings passed; `git diff --check` passed. Actual output
  matched the lesson's state/role explanation; no remote service contacted.
- Remaining: 139 units beginning G01-2.2, then every later row in revision 1.

#### G01-2.2 — Configuration scopes identity and effective settings

- Done: Wrote a synthetic global/local/command precedence lab, included-file
  origin example and identity/authentication distinction; indexed the leaf.
- Research/decisions: Refined section-2 configuration source selection using
  https://git-scm.com/docs/git-config (scopes, includes, environment, current
  set/get forms) and https://git-scm.com/book/en/v2/Getting-Started-First-Time-Git-Setup
  (identity motivation and origin inspection). Read original practitioner survey
  https://jvns.ca/blog/2024/02/16/popular-git-config-options/ for personal/work
  identity and preference trade-offs; corroborated with current config reference
  rather than adopting its favorite settings. All checked 2026-11-30. Modern
  worktree include conditions are acknowledged and owned by G03-3.2. Comparable
  JavaScript reference: Engines/runtimes/hosts for layer attribution, plus the
  holes distinction for a one-condition variation. No unrelated owner changed.
- Files touched: New G01-2.2 leaf, domain 01 README and this active LOG.
- Links fixed / added: Domain entry, preceding initialization and editor/pager
  owner links, primary/practitioner citations and return link.
- Verification: Executed the full Bash fence on Git 2.56.1/Bash 5.3.9. Observed
  Global Demo → local Local Demo → command One Command Demo → Local Demo;
  included email reports local scope and the scratch file origin; unsetting the
  local name restores Global Demo. Compared origin/scope tabs and dynamic paths
  against the declared output. All relative links and required headings passed
  the checker; `git diff --check` passed. Normal global/system files untouched.
- Remaining: 138 units beginning G01-3.1, then every later row in revision 1.

#### G01-3.1 — Record inspect and change a first snapshot

- Done: Wrote and ran the first complete edit/select/inspect/record/verify loop,
  with two commits and an evidence-scoped handoff; indexed the new section/leaf.
- Research/decisions: Before section 3 searched prior staged/working/commit
  coverage, read the already calibrated vocabulary owner and existing G01
  context; retained its complete three-state explanation as canonical. Current
  https://git-scm.com/docs/git-add, /docs/git-commit and /docs/git-diff establish
  staging time, ordinary recording and diff endpoints, including unborn cached
  diff behavior. Reused the evaluated Julia Evans terminology investigation for
  cached/index confusion. Checked 2026-11-30. Comparable JavaScript promise
  chaining traces values across a sequence; this lab traces selected contents.
- Files touched: New G01-3.1 leaf, domain 01 README and this active LOG.
- Links fixed / added: Domain section/entry, precise vocabulary/configuration
  and orientation links, primary citations and return navigation.
- Verification: Executed the complete fence on Git 2.56.1/Bash 5.3.9; checked
  ?? then A status, initial staged new-file patch, first snapshot text, unstaged
  modification and matching correction hunks, second recorded text, both commit
  subjects and empty final short status. Actual output matches each described
  transition. Navigation and numbered required-section checks passed;
  `git diff --check` passed. No hosting, delivery or application test claimed.
- Remaining: 137 units beginning G01-3.2, then every later row in revision 1.

#### G01-3.2 — Explain and reproduce a local change

- Done: Wrote a practical assessment with declared acceptance criteria, missing
  identity/editor failures, preserved staged work and an uncommitted experiment.
- Research/decisions: Section-3 source map carries forward. Checked current
  git-config user.useConfigOnly and identity override semantics; git-commit
  message/editor behavior corroborates the observed failure and -m repair.
  Read https://jvns.ca/blog/2024/04/10/notes-on-git-error-messages/ for original
  diagnosis pedagogy. Its observations motivate questions; actual target-binary
  output establishes this lab's diagnostics. Comparable JavaScript promise
  chaining traces failure boundaries; holes/undefined supports prediction and
  one-condition variation. The full three-state explanation remains linked.
- Files touched: New G01-3.2 leaf, domain 01 README and this active LOG.
- Links fixed / added: Assessment domain entry and precise existing local
  workflow/editor/configuration/vocabulary owners plus return navigation.
- Verification: Executed the complete Bash fence on Git 2.56.1/Bash 5.3.9.
  Observed identity refusal, deliberately missing editor refusal, successful
  explicit-message retry, MM status, 10:00→11:00 working diff, staged/recorded
  10:00 contents, working 11:00 contents and final unstaged modification.
  Reviewed every acceptance criterion and explained variation against those
  results. Navigation and required-section numbering/order passed;
  `git diff --check` passed. Missing editor is an intentional failure, not an
  unverified GUI integration; a usable editor was separately exercised in 1.2.
- Remaining: 136 units beginning G01-4.1, then every later row in revision 1.

#### G01-4.1 — Boundaries of setup and the local mental model

- Done: Wrote the real domain-ending ownership lesson and constructed mixed
  request with explained variation. All eight domain-01 leaves are now present;
  domain and track indexes truthfully identify foundations as complete.
- Research/decisions: Re-read the existing collaboration/release vocabulary
  boundary and the actual domain index. Applied the evaluated official command
  taxonomy/data model and prior local-versus-hosted source map; this leaf routes
  established concepts rather than introducing new release-sensitive operations.
  Comparable JavaScript Fundamentals domain boundary supplies canonical-owner
  navigation; avoid its unbuilt-link patterns. Future Git workflows remain
  plainly identified as later study, without links to absent lessons.
- Files touched: New G01-4.1 leaf; domain 01 and Git track READMEs; this active LOG.
- Links fixed / added: Domain section/entry, eight existing conceptual/local
  owner routes, track navigation and existing vocabulary boundary.
- Verification: `/tmp/tutorial-git-check.py` passed all root/Git relative links
  and required-section sequence/numbering. Read all three promises against the
  new lesson and manually checked the packet and variation against the facts.
  Compared domain-01 inventory with all eight approved G01 rows and their
  per-unit execution/inspection evidence; no absent leaf is indexed. This leaf
  is a constructed decision exercise, not an executed recovery/deployment.
  `git diff --check` passed.
- Remaining: 135 units beginning G02-1.1, then every later row in revision 1.

#### G02-1.1 — Tracked untracked ignored and removed paths

- Done: Began domain 02 with file-membership/lifecycle and shell-versus-Git
  matching labs; created an existing-content-only domain index and track entry.
- Research/decisions: Before G02 section 1 searched the repo for pathspec,
  untracked, rm and mv; retained vocabulary and G01 workflow/quoting owners.
  Evaluated https://git-scm.com/docs/git-rm, gitglossary#def_pathspec and
  git-add#_examples for removal safeguards and pattern expansion; inspected
  Pro Git Recording Changes for lifecycle sequencing. Also read the original NUS
  snapshot-selection lesson at
  https://nus-tic2002-ay2526s1.github.io/website/book/gitAndGithub/stage/index.html;
  it is prior-semester teaching material, not current command authority.
  Current 2.56.1 behavior and official docs corroborate selected examples.
  Comparable JavaScript array-creation leaf contrasts similar-looking operations
  and checks membership; its legacy species/performance claims are not reused.
- Files touched: New G02-1.1 leaf and domain 02 README; Git README; active LOG.
- Links fixed / added: Track → existing domain 02 → actual first leaf; links to
  foundations quoting/workflow, vocabulary and return navigation.
- Verification: Both complete fences executed on Git 2.56.1/Bash 5.3.9. Observed
  notes-only index despite empty directory, deletion/untracked rename pair,
  inferred exact rename, cached removal preserving draft, ordinary removal plus
  retained HEAD contents; then two root text files from shell expansion versus
  all three including nested archive/older.txt from Git matching. All outputs
  matched the explanations. Relative links and numbered required sections passed;
  `git diff --check` passed. No deletion/history rewrite occurred outside fixtures.
- Remaining: 134 units beginning G02-1.2, then every later row in revision 1.

#### G02-1.2 — Ignore rules and troubleshooting

- Done: Wrote shared/local/user exclusion choices, a parent-directory negation
  failure and repair, origin diagnostics and explicit tracked-to-ignored selection.
- Research/decisions: Refined current https://git-scm.com/docs/gitignore and
  https://git-scm.com/docs/git-check-ignore for precedence, parent pruning,
  verbose output and no-index semantics. The prior NUS source contributes
  snapshot-selection pedagogy only; its inspected page did not expose an ignore
  section, so the lesson explicitly sources exclusion rules to primary references.
  Current Git 2.56.1 queries corroborate the fixture. Comparable JavaScript holes
  versus undefined emphasizes different underlying states with similar surface
  appearances; lifecycle and configuration mechanics are linked to their owners.
- Files touched: New G02-1.2 leaf, domain 02 README and this active LOG.
- Links fixed / added: Domain entry, existing lifecycle/configuration owners,
  primary diagnostic references and return navigation.
- Verification: Executed the complete fence on 2.56.1/Bash 5.3.9. Verbose query
  reported the project/local/user file origins, parent build exclusion, working
  root exception and repaired child exception; index retained tracked.log despite
  the rule. --no-index showed its policy, cached removal preserved its text and
  final status matched three additions plus staged deletion. All relative links
  and required-section order/numbering passed; `git diff --check` passed.
- Remaining: 133 units beginning G02-2.1, then every later row in revision 1.

#### G02-2.1 — Whole-file and partial staging

- Done: Wrote a coherent-change selection lesson with a combined hunk split
  into accepted priority and declined debug edits; verified the prepared,
  recorded and remaining working contents and indexed the actual section.
- Research/decisions: Before section 2 searched full README coverage for partial
  staging/add-p/hunks; only orientation references existed. Current git-add
  interactive/patch documentation anchors s/y/n/q and editing limitations.
  Evaluated George Brocklehurst's original Goal-Oriented Git (2016-01-15),
  https://books.thoughtbot.com/assets/goal-oriented-git.pdf, specifically the
  purposeful-commit/patch-selection chapter and split-hunk discussion, not the
  entire book. Transfer its outcome-oriented explanation; current docs and run
  establish prompts rather than treating a 2016 toolchain as current. Comparable
  JavaScript holes/undefined contrasts similar-looking states; full existing
  staging semantics stay linked to the foundations/vocabulary owner.
- Files touched: New G02-2.1 leaf, domain 02 README and this active LOG.
- Links fixed / added: New section/entry, existing selection/assessment owners,
  source references and return navigation.
- Verification: Executed complete fixture on Git 2.56.1/Bash 5.3.9. Observed
  initial combined hunk, actual split into two, accepted priority-only cached
  diff, declined debug-only working diff, prepared priority=2/debug=off and MM
  status. After commit, recorded debug remains off, working debug remains on
  and status is unstaged-only. Supplied stdin answers exercise the actual Git
  patch interface for a fixed fixture; not a simulated selection or generic
  automation API. Required headings and all relative links passed;
  `git diff --check` passed. No claim that testing working files validates a
  different staged program snapshot.
- Remaining: 132 units beginning G02-2.2, then every later row in revision 1.

#### G02-2.2 — File content edge cases during staging

- Done: Wrote executable-state, symbolic-link/removed-target and intent-to-add
  comparisons with direct index evidence; indexed the actual leaf.
- Research/decisions: Refined current https://git-scm.com/docs/git-add for
  index-only --chmod and intent-to-add semantics; consulted git-ls-files for
  stage display. Existing section-2 source evaluation and file/link vocabulary
  ownership carry forward. Comparable JavaScript holes/undefined distinguishes
  membership from selected contents through observations. Linux filesystem
  assumptions are explicit; portable differences and filters stay in domain 10.
- Files touched: New G02-2.2 leaf, domain 02 README and this active LOG.
- Links fixed / added: Domain entry, existing file/link, lifecycle and partial
  staging owners, primary references and return navigation.
- Verification: Recovered the complete LOG, revision/approval and disk/Git after
  compaction; reconciled this uncommitted unit before advancing. Executed the
  complete fence with Git 2.56.1/Bash 5.3.9: index mode 100755 while working script
  remained non-executable, then hello after chmod; symlink mode 120000 with target
  spelling; intent-to-add working patch with no cached path, then selected bytes;
  final A future.txt, A shortcut, D target.txt, M tool.sh. Outputs match the
  explanations. Initial checker invocation used unavailable `python`; retry with
  python3 passed all root/Git links and required section numbering/order.
  `git diff --check` passed. No Windows or content-filter execution claimed.
- Remaining: 131 units beginning G02-3.1, then every later row in revision 1.

#### G02-3.1 — Compare working index and committed contents

- Done: Wrote endpoint selection, patch reading, cancellation, binary-view limits
  and deliberate whitespace failure/repair; indexed the actual new section.
- Research/decisions: Before section 3 searched full README coverage for diff
  endpoints/checks and metadata; read the complete existing snapshot vocabulary
  owner again. Refined https://git-scm.com/docs/git-diff for comparisons, binary
  numstat and --check; consulted /docs/diff-format for patch format. Revisited
  Pro Git Recording Changes, specifically staged/unstaged observations, and the
  evaluated Julia Evans terminology study. Sources checked 2026-11-30; reference
  semantics plus actual 2.56.1 output settle behavior. JavaScript holes/undefined
  is the comparable similar-surface/different-state teaching reference. The new
  cancellation and binary fixtures extend rather than reprint the owner lesson.
- Files touched: New G02-3.1 leaf, domain 02 README and this active LOG.
- Links fixed / added: Domain section/entry, precise snapshot, partial-staging,
  entry-mode and ignore owners, primary/teaching sources and return navigation.
- Verification: Executed complete fence with Git 2.56.1/Bash 5.3.9. Observed MM
  note plus untracked scratch; opposite staged/working hunks and empty HEAD-to-
  working comparison; binary indicator and dash numstat; trailing-whitespace
  diagnostic/status 2; successful repaired check with only binary change selected.
  Reviewed all promises, marker/range explanations and limits against those
  results. All root/Git links and required headings passed; diff whitespace check
  passed. No binary-format validation or application correctness claim.
- Remaining: 130 units beginning G02-3.2, then every later row in revision 1.

#### G02-3.2 — Commit scope messages and metadata

- Done: Wrote coherent scope/rationale guidance and a two-file recording lab
  with distinct author/committer metadata and a neutral parsed trailer.
- Research/decisions: Section-3 DRY search and snapshot/configuration owners
  carry forward. Refined current git-commit author/date/message/trailer controls
  and git-interpret-trailers parsing documentation. Read Chris Beams's original
  https://cbea.ms/git-commit/ (2014-08-31) for rationale and subject/body clarity;
  treat style/length suggestions as conventions, and reject extrapolating its
  historical IDE opinion into present guidance. Compared the previously read
  Goal-Oriented Git message discussion; current command semantics and fixture
  corroborate the application. JavaScript promise-chaining calibration transfers
  tracing a complete result and explaining the evidence boundary.
- Files touched: New G02-3.2 leaf, domain 02 README and this active LOG.
- Links fixed / added: Actual domain entry, diff/configuration/workflow owners,
  primary and original practitioner citations and return navigation.
- Verification: Executed complete fence with Git 2.56.1/Bash 5.3.9. Observed two
  selected modifications and matching 09:00 contents; fuller display showed
  synthetic Writer/Recorder, explicitly different Nov 29/30 dates, subject/body
  and trailer. Parser returned only Lab-case: saturday-hours. Both recorded
  files matched; final status empty. Promises, coherence argument and metadata
  limits inspected. All root/Git relative links, required headings and diff
  whitespace checks passed. No actual review endorsement, signing or hosting.
- Remaining: 129 units beginning G02-3.3, then every later row in revision 1.

#### G02-3.3 — Inspect the result with log show and basic graph views

- Done: Wrote compact/detailed inspection and a three-commit lab proving complete
  snapshot membership and direct parents independently of change summaries.
- Research/decisions: Searched repo graph/show/parent coverage; existing snapshot
  and prior metadata owners remain canonical. Refined current git-log graph,
  formatting and history-limit guidance and git-show object/content modes.
  Read Pro Git Viewing the Commit History for complementary views; selected
  its teaching sequence, not universal SHA-1 length or broad machine-parsing
  assurances. Current manual semantics and 2.56.1 output corroborate the lab.
  Comparable JavaScript holes/undefined contrasts an absent-looking summary
  with direct membership evidence; branching/range internals remain later owners.
- Files touched: New G02-3.3 leaf, domain 02 README and this active LOG.
- Links fixed / added: Actual domain entry, metadata/diff/first-workflow owners,
  current reference and teaching citations plus return navigation.
- Verification: Executed complete fence on Git 2.56.1/Bash 5.3.9. Three subjects
  appeared in the stated graph order with HEAD -> main; latest change summary
  listed only added guide, complete tree listed three files, recorded hours and
  contact matched. Latest guide patch matched; assertions verified the exact
  captured parent ID and no initial parent, final status empty. No fixed hashes
  or dates assumed. All root/Git links, numbered sections and diff checks passed;
  manually reviewed promises and the limitations of a restricted history view.
- Remaining: 128 units beginning G02-4.1, then every later row in revision 1.

#### G02-4.1 — Review a mixed working tree before committing

- Done: Wrote the two-commit assessment with acceptance criteria, seeded index
  defect, generated output, preserved experiment, solution and evaluation rubric.
- Research/decisions: Section-4 repo search found the established Git owners and
  cross-track testing discussions; reuse Git selection/diff/ignore/metadata
  lessons instead of teaching a general test framework. Current git-add/show
  evidence and the evaluated Goal-Oriented Git purposeful-change guidance carry
  forward. JavaScript promise-chaining is the comparable failure-tracing model.
  The extracted selected script has no dependencies; explicitly limit that check
  instead of claiming it reconstructs a general application snapshot.
- Files touched: New G02-4.1 leaf, domain 02 README and this active LOG.
- Links fixed / added: Actual synthesis section/entry, seven precise existing
  Git owner routes, current primary references and return navigation.
- Verification: Executed the complete assessment on Git 2.56.1/Bash 5.3.9. Working
  check passed, selected script failed at 08:00, repaired selected/recorded script
  and guide checks passed. First staged list contained script+guide, second only
  .gitignore. Final tree excluded build output; rule origin and local presence
  passed; experiment remained on locally/off recorded and unstaged. All acceptance
  assertions and explained output matched. All root/Git relative links, required
  headings and diff checks passed. No broader suite or hosted checks claimed.
- Remaining: 127 units beginning G02-5.1, then every later row in revision 1.

#### G02-5.1 — Boundaries of snapshot preparation

- Done: Wrote the domain-ending ownership map and evidence-routing packet with
  a teammate-revision variation; completed all nine approved domain-02 leaves.
- Research/decisions: Read domain 02 index and prior foundations boundary;
  existing snapshot/integration vocabulary and evaluated primary command taxonomy
  anchor the boundaries. Reuse the full earlier operational explanations. The
  comparable JavaScript Fundamentals boundary calibration supplies precise owner
  navigation. Future recovery/collaboration/history domains remain prose routes
  without absent-file links. No new version-sensitive operation introduced.
- Files touched: New G02-5.1 leaf, domain 02 README, Git README and active LOG.
- Links fixed / added: Actual overlap entry and precise existing owners; domain
  and track truthfully mark domain 02 complete. No other track changed.
- Verification: All root/Git relative links and numbered required sections passed
  the checker; git diff --check passed. Read all three promises and reasoned both
  packet variants against the stated evidence. Compared domain inventory against
  the nine approved G02 rows and their unit evidence; no missing leaf is indexed.
  This boundary leaf is a constructed reasoning exercise, not live history
  removal, transport or delivery verification.
- Remaining: 126 units beginning G03-1.1, then every later row in revision 1.

#### G03-1.1 — Create switch rename and delete branches

- Done: Began domain 03 with branch movement, dirty-switch refusal/preservation,
  rename/deletion checks and current upstream-aware cleanup preview/exemption.
- Research/decisions: Searched full README branch/detached/worktree coverage and
  read the complete existing branches/tags/remotes vocabulary owner. Refined
  current git-branch and git-switch semantics, including Git 2.56 --delete-merged
  eligibility, dry-run and deleteMerged exemptions; read Pro Git's branching
  scenario for purpose-first sequencing. Reused Julia Evans error-message study
  for diagnosis, excluding destructive habitual retries. Actual target-binary
  experiments corroborate current semantics. JavaScript promise-chaining reference
  transfers state/failure tracing; reference definitions stay in IT Vocabulary.
- Files touched: New G03-1.1 leaf and domain 03 README, Git README, active LOG.
- Links fixed / added: Track/domain/actual leaf chain, existing vocabulary,
  configuration and graph owners, primary/practitioner citations and returns.
- Verification: Both full fences executed on Git 2.56.1/Bash 5.3.9. Only selected
  proposal advanced; switch refused overwriting 10:00, preserved branch/content
  assertions passed; new local branch committed edit, rename succeeded, unmerged
  delete refused, disposable name deleted. Cleanup preview retained both names;
  actual deletion removed eligible local-upstream name and exempted keep name.
  Expected stderr inspected. All root/Git links, required headings and diff checks
  passed. Remote freshness/refspec variants explicitly remain unexecuted here.
- Remaining: 125 units beginning G03-1.2, then every later row in revision 1.

#### G03-1.2 — Detached and unborn HEAD in practice

- Done: Wrote name-versus-revision diagnosis, retained detached experiment and
  independent-root lab with explicit preservation/erasure distinctions.
- Research/decisions: Section-1 vocabulary/DRY/source map carries forward.
  Inspected current git-switch detached/orphan behavior and git-checkout's full
  detached-HEAD lifecycle section; use switch for the operations and avoid
  generalizing checkout's different orphan behavior. Evaluated Julia Evans
  terminology/error pedagogy remains relevant. Comparable JavaScript holes/
  undefined reference distinguishes two empty-looking states through queries.
- Files touched: New G03-1.2 leaf, domain 03 README and this active LOG.
- Links fixed / added: Domain entry, exact vocabulary/lifecycle/init/parent
  owners, current primary citations and return navigation.
- Verification: Complete fence executed with Git 2.56.1/Bash 5.3.9. Named initial
  main had no revision; detached view had no branch label and original contents;
  experiment commit did not move main, new branch retained it. Orphan removed
  tracked note, awaited first commit, then recorded a parentless notice; main
  tip/content retained and final status empty. All assertions, output explanations,
  relative links, required sections and diff checks passed. Reflog/expiry behavior
  is an explicit later owner, not a simulated recovery claim here.
- Remaining: 124 units beginning G03-2.1, then every later row in revision 1.

#### G03-2.1 — Fast-forward and merge commits

- Done: Wrote and executed fast-forward, divergent merge and explicit no-ff
  boundary cases, with parent-order, source-retention and content assertions.
- Research/decisions: Before section 2 searched full existing merge/semantic
  coverage and read the complete integration vocabulary owner. Current git-merge
  reference supplies ff options, pre-merge preservation and no-commit limitations.
  Read relevant mainline/integration passages from Martin Fowler's original
  https://martinfowler.com/articles/branching-patterns.html (2020); use its
  isolation/feedback/verification reasoning, not a universal graph mandate or
  claim local merging completes distributed integration. Pro Git branching
  teaching remains a comparison. JavaScript promise-chaining calibration transfers
  stepwise state evidence; full definitions stay linked to vocabulary.
- Files touched: New G03-2.1 leaf, domain 03 README and this active LOG.
- Links fixed / added: Actual integration section/entry, vocabulary/branch/parent
  owners, current primary and original practitioner citations, return navigation.
- Verification: Full fence passed on Git 2.56.1/Bash 5.3.9. FF reused exact topic
  ID with original parent; divergence refused FF and retained main; ordinary
  merge recorded expected ordered parents and source tip stayed fixed. Three
  combined file reads matched. Descendant topic with no-ff created distinct
  two-parent boundary, final graph matched and status empty. Expected refusal
  stderr inspected. All links, required headings and diff checks passed.
  No semantic application, remote or hosted integration claimed.
- Remaining: 123 units beginning G03-2.2, then every later row in revision 1.

#### G03-2.2 — Resolve content and path conflicts

- Done: Wrote three-stage inspection, abort/retry/continue, Git 2.56 marker-aware
  selection and combined modify-delete/rename-rename resolution with final tree.
- Research/decisions: Section-2 DRY and integration vocabulary ownership carry
  forward. Refined current git-merge conflict stages, diff3 presentation and abort/
  continue behavior, plus git-add --resolved scope/restrictions. Pro Git conflict
  walkthrough supplies the compare/decide/select teaching progression; extend it
  with original path fixtures and current APIs. JavaScript promise-chaining
  reference transfers tracing failures and explicit continuation boundaries.
- Files touched: New G03-2.2 leaf, domain 03 README and this active LOG.
- Links fixed / added: Domain entry, integration/membership/snapshot-check owners,
  primary/teaching citations and return navigation.
- Verification: Both complete fences passed on Git 2.56.1/Bash 5.3.9. Text conflict
  retained all three stated inputs; marker-aware add refused; abort restored exact
  tip/content/clean state. Retry selected agreed 09:30, cleared unmerged entries,
  continued with expected ordered parents. Path case reported DU/AU/DD/UA and
  missing legacy stage 2; selected revised instruction, deleted unwanted names
  and added agreed destination. Final recorded tree/text and clean state matched.
  Inspected expected fatal marker diagnostic; no unexpected error. All root/Git
  links, required numbered sections and diff checks passed. Business agreement
  is supplied by the exercise, not inferred from a successful stage or merge.
- Remaining: 122 units beginning G03-2.3, then every later row in revision 1.

#### G03-2.3 — Verify semantic integration and reuse resolutions

- Done: Wrote three independent integration labs: clean-text runtime defect and
  repair, reviewed rerere reuse, and strategy-versus-hunk preference tree contrast.
- Research/decisions: Searched full README rerere/strategy/semantic coverage;
  vocabulary retains semantic definitions. Refined current git-rerere commands,
  autoupdate and git-merge strategy semantics. Read Martin Fowler's original
  https://martinfowler.com/bliki/SemanticConflict.html (2011-08-04) for changed
  assumptions across a clean merge, corroborated by an executed local Bash
  function/caller fixture. Pro Git Rerere page was opened for navigation only;
  its body was not used as evidence. JavaScript promise-chaining comparison
  transfers failure tracing; holes/undefined supports two-location observations.
- Files touched: New G03-2.3 leaf, domain 03 README and this active LOG.
- Links fixed / added: Domain entry, existing conflict/graph/snapshot/vocabulary
  owners, original practitioner/current primary references and return navigation.
- Verification: All three fences passed on Git 2.56.1/Bash 5.3.9. Both branches'
  original callers passed; clean no-commit merge had no unmerged entries but new
  caller failed; repaired combined callers passed. Rerere recorded/reused agreed
  text, while UU/index remained until reviewed selection with autoupdate false.
  -X ours retained incoming extra file, -s ours omitted it while retaining main
  mode; assertions/tree matched. Expected diagnostics inspected. All root/Git
  links, required headings and diff checks passed. Local contract test only;
  no HTTP service, distributed integration or performance benchmark claimed.
- Remaining: 121 units beginning G03-3.1, then every later row in revision 1.

#### G03-3.1 — Worktree lifecycle and shared state

- Done: Wrote separate checkout/index evidence, shared commit visibility,
  refusal cases, lock/unlock/move/remove and truthful retained-branch cleanup.
- Research/decisions: Before section 3 searched full README worktree coverage;
  existing reference/init/selection owners remain canonical. Read current
  git-worktree lifecycle, shared/per-worktree state, config/link-policy passages.
  Read opening motivation/state examples from Daniel Meier's original
  https://dme86.github.io/2026/07/03/Why-Git-Worktrees-Are-Awesome-for-Parallel-Development/
  for stable task directories, not as a whole-article review or command authority.
  Manual and 2.56.1 run corroborate selected teaching. JavaScript holes/undefined
  calibration supports querying two distinct state locations instead of inferring
  them from one shared reference. Physical metadata stays in domain 12.
- Files touched: New G03-3.1 leaf, domain 03 README and this active LOG.
- Links fixed / added: Actual section/entry, branch/detached/init/selection owners,
  current primary/original practitioner references and return navigation.
- Verification: Full fence passed with Git 2.56.1/Bash 5.3.9. Topic had MM and
  different staged/working text while main stayed baseline/clean. Duplicate-main
  checkout and dirty removal refused; file-preservation assertion passed. Topic
  commit became immediately readable without moving main. Lock reason appeared,
  move refused, unlock/move/clean remove succeeded; topic recorded contents
  remained readable and prune preview was empty. Expected stderr inspected.
  All relative links, numbered sections and diff checks passed. Relative-linking,
  submodule and external build/service isolation variants are guidance only here.
- Remaining: 120 units beginning G03-3.2, then every later row in revision 1.

#### G03-3.2 — Worktree configuration and interruption workflow

- Done: Wrote urgent recorded-base correction preserving feature index/worktree,
  effective worktree overrides and current location-based conditional inclusion.
- Research/decisions: Section-3 DRY and first-hand directory motivation carry
  forward. Refined current git-worktree configuration extension/migration limits
  and git-config worktree/worktree-i/onbranch/gitdir include distinctions.
  Existing scope/identity owner remains canonical; initial authorship integrates
  current location conditions here rather than a deferred update. JavaScript
  engines/runtimes/hosts calibration transfers attribution to the correct layer.
- Files touched: New G03-3.2 leaf, domain 03 README and this active LOG.
- Links fixed / added: Domain entry, precise configuration/lifecycle/integration
  owners, primary references and return navigation.
- Verification: Complete fence passed with Git 2.56.1/Bash 5.3.9. Hotfix HEAD/index
  started at baseline; local context 3 became worktree 7 only there, name override
  left primary identity unchanged. Location include reported global scope/included
  origin only for hotfix; nonmatch handled. Recorded correction showed Hotfix Demo
  and 09:00. Clean directory removed, main/feature tips stayed baseline, primary
  selected/unfinished text assertions passed and MM remained. All links, numbered
  sections and diff checks passed. Existing-repository migration, older-client,
  symlink/case conditions and external service isolation are not executed claims.
- Remaining: 119 units beginning G03-4.1, then every later row in revision 1.

#### G03-4.1 — Integrate a feature while delivering a hotfix

- Done: Wrote full worktree/merge assessment with seeded draft states, recorded
  hotfix, meaningful feature conflict, executable combined report and review rubric.
- Research/decisions: Section-4 DRY check found prior hotfix/worktree owners;
  current merge/worktree evidence and evaluated integration/feedback practitioner
  map carry forward. JavaScript promise-chaining calibration supports tracing
  state through successful and interrupted steps. Reuse canonical mechanics
  through exact links; deliver locally to main only, with hosted delivery outside
  this fixture's evidence. No new command semantics introduced.
- Files touched: New G03-4.1 leaf, domain 03 README and this active LOG.
- Links fixed / added: Actual synthesis section/entry and three exact operational
  owner routes plus return navigation.
- Verification: Complete fence passed on Git 2.56.1/Bash 5.3.9. Baseline, feature,
  hotfix and combined reports met 10:00/off, 10:00/on, 09:00/off and 09:00/on
  assertions. Main first equaled hotfix, conflict stages matched, combined repair
  cleared unmerged entries and recorded ordered hotfix/feature parents. Recorded
  main retained baseline draft; clean integration check passed. Primary feature
  tip, selected/working draft and untracked note retained; final MM/?? and graph
  matched, clean linked directories removed. All links, numbered sections and
  diff checks passed. No remote/release/service delivery claimed.
- Remaining: 118 units beginning G03-5.1, then every later row in revision 1.

#### G03-5.1 — Boundaries of branches and integration

- Done: Wrote domain ownership map and old-check/current-revision packet with a
  current-failure variation; completed all nine approved domain-03 leaves.
- Research/decisions: Read current domain index and JavaScript Fundamentals
  boundary again; transfer precise owner navigation, excluding its stale future-
  track wording and imperfect links. Existing vocabulary, merge/worktree primary
  evidence and evaluated integration reasoning anchor this synthesis. Upcoming
  recovery/replay/policy/internals remain explicit prose routes, not absent links.
- Files touched: New G03-5.1 leaf, domain 03 and Git READMEs, active LOG.
- Links fixed / added: Actual overlap entry, precise existing operational owners,
  prior boundary and vocabulary links; domain/track now truthfully mark 03 complete.
- Verification: All root/Git relative links, numbered required sections and diff
  checks passed. Read all promises and both packet variants for evidence limits,
  preservation and correct next owner. Compared domain inventory against all nine
  G03 rows and their logged verification. This is a constructed diagnostic packet,
  not an executed hosted check/recovery or proof the whole track is complete.
- Remaining: 117 units beginning G04-1.1, then every later row in revision 1.

#### G04-1.1 — Restore and unstage selected contents

- Done: Began recovery domain with explicit source/destination choices, selective
  unstage, tracked deletion recovery and earlier-file selection without ref movement.
- Research/decisions: Before section 1 searched full README restore/reset/clean
  coverage; retain snapshot vocabulary and prior diff/branch owners. Refined
  current git-restore defaults, path removal and patch direction. Revisited Pro
  Git Reset Demystified's state-oriented explanation, excluding its overbroad
  claim that only hard reset can be dangerous and its legacy checkout recipes.
  Reused Julia Evans terminology study for reset/revert/restore confusion.
  JavaScript holes/undefined calibration transfers distinguishable state queries.
- Files touched: New G04-1.1 leaf/domain 04 README, Git README and active LOG.
- Links fixed / added: Actual track/domain/leaf chain, precise vocabulary/diff/
  branch owners, primary/teaching/practitioner citations and return navigation.
- Verification: Complete fence passed on Git 2.56.1/Bash 5.3.9. Selective unstage
  reset only note index to Current, preserving Later working and Other selected.
  Deliberate worktree restore/recovery produced Current; earlier source restored
  both note destinations to Original without moving captured HEAD or disturbing
  other's selected bytes. Final two staged-only paths matched. All root/Git links,
  numbered required sections and diff checks passed. Discard of the lab's later
  working text is an explicit exercise choice, not a general lossless recovery.
- Remaining: 116 units beginning G04-1.2, then every later row in revision 1.

#### G04-1.2 — Preview cleanup and protect untracked work

- Done: Wrote candidate-set comparisons and path-limited disposable cleanup,
  retaining tracked edits, an untracked draft and ignored dummy local settings.
- Research/decisions: Section-1 DRY/ownership map carries forward. Read current
  git-clean pathspec/force/exclusion semantics and Pro Git's actual cleaning
  section for preview-first pedagogy. Reject equating ignored with disposable or
  promoting a broad force-clean alias; retain prior Julia Evans diagnosis input
  without adopting habitual destructive cleanup. JavaScript holes/undefined
  comparison transfers explicit candidate-set differences and presence checks.
- Files touched: New G04-1.2 leaf, domain 04 README and this active LOG.
- Links fixed / added: Domain entry, ignore/pathspec/restore/worktree owners,
  primary/teaching citations and return navigation.
- Verification: Full fence passed on Git 2.56.1/Bash 5.3.9. Ordinary preview listed
  draft+scratch, -x added local settings/build, -X listed only ignored settings/
  build. Presence assertions proved previews nondestructive. Scoped deletions
  removed only scratch/build; force-required attempt refused and draft remained.
  Final source edit, draft and ignored settings retained. Added labels to separate
  later scoped previews and reran successfully. Expected refusal stderr inspected;
  all links, numbered sections and diff checks passed. No nested-repository or
  concurrent-generator deletion was performed; those limits are explicit.
- Remaining: 115 units beginning G04-2.1, then every later row in revision 1.

#### G04-2.1 — Reset modes and their preservation boundaries

- Done: Wrote isolated soft/mixed/hard state comparison, path-limited index
  form, ORIG_HEAD/retained-reference checks and untracked obstruction overwrite.
- Research/decisions: Before section 2 searched complete repo for Git-reset/
  ORIG_HEAD coverage; existing restore/diff/branch owners remain linked. Refined
  current git-reset mode/path/ORIG_HEAD and --merge/--keep preconditions. Pro Git
  Reset Demystified supplies state progression; explicitly reject its overbroad
  hard-only danger statement and branch-erasure shortcuts. Julia Evans terminology
  input remains relevant. JavaScript holes/undefined calibration transfers
  same-input, one-operation variation with observed state tables.
- Files touched: New G04-2.1 leaf, domain 04 README and this active LOG.
- Links fixed / added: Actual recorded-history section/entry, restore/cleanup/
  branch/diff owners, primary/teaching citations and return navigation.
- Verification: Both full fences passed on Git 2.56.1/Bash 5.3.9. Path reset kept
  HEAD=v2/work=v4 while index=v1; reseeded cases gave soft v1/v3/v4, mixed
  v1/v1/v4 and hard v1/v1/v1. Each ORIG_HEAD and retained branch still identified
  committed v2; unobstructing draft survived. Separate hard reset overwrote the
  untracked returning path with its target's recorded content. Every assertion
  and explained status matched. All root/Git links, numbered sections and diff
  checks passed. Actual loss was intentional dummy fixture content only; no
  external refs or shared history changed.
- Remaining: 114 units beginning G04-2.2, then every later row in revision 1.

#### G04-2.2 — Revert commits and merge results

- Done: Wrote inspected ordinary compensation, merge-mainline choice and continued
  topic versus deliberate feature reintroduction with recorded assertions.
- Research/decisions: Section-2 DRY and restore/reset/parent owners carry forward.
  Refined current git-revert mainline/no-commit semantics. Read original first-party
  Torvalds/Hamano faulty-merge reasoning (2008, in Git v2.56.1 documentation),
  https://raw.githubusercontent.com/git/git/v2.56.1/Documentation/howto/revert-a-faulty-merge.adoc,
  through continued versus rebuilt-topic discussion; do not claim every revert
  should be reverted blindly. Actual 2.56.1 fixtures corroborate retained ancestry
  and later-delta behavior. JavaScript promise-chaining calibration transfers
  tracing a compensating operation and its subsequent consequences.
- Files touched: New G04-2.2 leaf, domain 04 README and this active LOG.
- Links fixed / added: Domain entry, exact reset/merge-parent/semantic owners,
  current primary/original first-party citations and return navigation.
- Verification: Both full fences passed on Git 2.56.1/Bash 5.3.9. Prepared inverse
  retained HEAD until explicit commit, restored 100 while preserving later note
  and original 120 record. Merge revert relative to verified parent 1 removed
  original feature content but kept main file; same-tip merge did nothing. Later
  topic merge added only later.txt; alternate branch reverted the compensation
  and retained original+later feature content. Graph/assertions/status matched;
  all links, required headings and diff checks passed. No service/data rollback
  or live collaboration action implied.
- Remaining: 113 units beginning G04-3.1, then every later row in revision 1.

#### G04-3.1 — Recover commits through reflogs and rescue references

- Done: Wrote displaced-tip inspection/rescue with retained newer local edits,
  clean review checkout and explicit expiration/reachability/recovery limits.
- Research/decisions: Before section 3 searched complete README reflog/rescue
  coverage; existing branch/reset/worktree owners remain canonical. Refined
  current git-reflog local logging/selectors and git-gc entry/object retention
  distinctions, including configurable 90/30-day defaults without guarantees.
  Read Pro Git's actual Data Recovery example for inspect-then-name sequencing;
  exclude its later removal/pruning exercises and legacy storage generalizations.
  Reuse evaluated practitioner terminology/recovery-misconception input.
  JavaScript holes/undefined calibration transfers same-looking missing-state
  diagnosis from different queries; no fabricated per-edit journal claim.
- Files touched: New G04-3.1 leaf, domain 04 README and this active LOG.
- Links fixed / added: Actual recovery section/entry, snapshot/reset/detached/
  worktree owners, primary/teaching citations and return navigation.
- Verification: Full fence passed with Git 2.56.1/Bash 5.3.9. Ordinary main log
  omitted correction; local reflog showed reset and prior tip at the controlled
  selector. Candidate stat/content matched and new rescue branch retained exact
  displaced ID. Main/index/newer working text/draft stayed intact; clean linked
  review contained correction and was removed. Final M/?? matched. All links,
  numbered sections and diff checks passed. No expiry/prune, backup, remote-log
  transfer or never-recorded edit recovery was performed or claimed.
- Remaining: 112 units beginning G04-3.2, then every later row in revision 1.

#### G04-3.2 — Stash selected work and recover conflicts

- Done: Wrote selected path/untracked scope, distinct index restoration, apply/
  drop, conflicting pop retention and original-base branch recovery comparisons.
- Research/decisions: Section-3 DRY/ref/selection/worktree ownership carries
  forward. Refined current git-stash pathspec, index, pop failure and branch
  semantics; read Pro Git stashing/index/branch passages for scenario progression.
  Optional push variants are accurately labeled documentation choices rather
  than claiming all combinations executed. JavaScript promise-chaining reference
  transfers application failure versus retained state and explicit continuation.
- Files touched: New G04-3.2 leaf, domain 04 README and this active LOG.
- Links fixed / added: Domain entry, precise restore/conflict/worktree/reflog
  owners, current primary/teaching citations and return navigation.
- Verification: Both full fences passed with Git 2.56.1/Bash 5.3.9. Path-limited
  -u stashed note/draft, leaving other edit/cache; apply --index restored selected
  versus working bytes and retained entry until verified drop. Conflicting pop
  retained original ID and UU entries; resolution normal commit had one parent.
  Stash branch started at original base, restored original experiment, consumed
  selected entry, and subsequent commit left corrected main unchanged. All
  assertions/output matched. Corrected mentor wording to avoid an inaccurate
  count of excluded inputs; link/required-heading/diff checks passed afterward.
  No stash sharing, exhaustive option matrix or permanent-backup claim.
- Remaining: 111 units beginning G04-3.3, then every later row in revision 1.

#### G04-3.3 — Diagnose an interrupted operation

- Done: Wrote operation recognition, clean-start abort and resolution continuation
  for merge/cherry-pick/rebase, plus quit-retained-content diagnosis and repair.
- Research/decisions: Existing section-3 DRY, conflict/stash/restore/ref owners
  carry forward. Read current rebase mode controls, cherry-pick sequencer controls
  and merge continue/abort/quit semantics. Evaluated original terminology/error
  investigation remains the practitioner input for similar-looking messages.
  Bounded replay setup is explained here; full range/series/replay policy remains
  in domain 06. JavaScript promise-chaining calibration transfers failure-state
  recognition and operation-specific continuation instead of generic retries.
- Files touched: New G04-3.3 leaf, domain 04 README and this active LOG.
- Links fixed / added: Domain entry, exact conflict/stash/restore/rescue owners,
  current primary references and return navigation.
- Verification: Both full fences passed on Git 2.56.1/Bash 5.3.9. Inspected actual
  status for three interrupted operations. Each abort restored original exact
  tip/name/clean state; retry resolution continued and produced agreed recorded
  text with expected two-parent merge or one-parent replay. Quit fixture retained
  exact marker text/unmerged entries; continue correctly refused missing merge
  state, then explicit path restore returned known main/clean contents. Expected
  conflict/replay/fatal diagnostics inspected. All links, numbered sections and
  diff checks passed. Autostash and other quit variants are documented limits,
  not falsely reported as executed here.
- Remaining: 110 units beginning G04-4.1, then every later row in revision 1.

#### G04-4.1 — Recover a damaged checkout without losing new edits

- Done: Wrote recovery assessment combining displaced report commit, damaged/
  deleted tracked files, accidental generated selection and preserved draft states.
- Research/decisions: Existing section-4 target-state search found canonical
  restore/clean/reset/reflog/preparation owners; their evaluated current primary
  and first-party recovery reasoning carries forward. Reuse via precise links.
  JavaScript promise-chaining calibration transfers ordered evidence/repair and
  explicit limits; reject the previously evaluated blind hard-reset alias.
  Damaged checkout is explicitly distinct from object-database corruption.
- Files touched: New G04-4.1 leaf, domain 04 README and this active LOG.
- Links fixed / added: Actual assessment section/entry and five precise recovery/
  preparation routes plus return navigation.
- Verification: Full fence passed with Git 2.56.1/Bash 5.3.9. Seeded D/A/MM/M/??
  states matched. Candidate recorded standalone report printed 09:00; rescue ID
  matched. Restored selected/working report and missing instructions, unstaged
  generated output while preserving its bytes; main remained baseline. Both
  draft versions and personal note retained, generated membership/rule assertions
  passed, final selected draft+report and MM/M/?? matched. All links, numbered
  sections and diff checks passed. No repair commit or recovery of an unsaved
  buffer claimed; remaining selected scope is explicitly part of the handoff.
- Remaining: 109 units beginning G04-5.1, then every later row in revision 1.

#### G04-5.1 — Boundaries of local recovery

- Done: Wrote preservation/custody ownership map and scoped recovery handoff
  packet with clone-receipt variation; completed all nine approved domain-04 leaves.
- Research/decisions: Read complete domain index and existing collaboration/
  release boundary. Reuse evaluated source-versus-external-state evidence and
  precise local owners; do not copy the vocabulary boundary's now-historical
  planned-Git wording. JavaScript Fundamentals boundary calibration transfers
  exact navigation and fitting next study. Future remote/integrity/backup work
  remains prose guidance without absent-file links.
- Files touched: New G04-5.1 leaf, domain 04 and Git READMEs, active LOG.
- Links fixed / added: Actual overlap entry and precise existing owners; domain
  and track truthfully mark recovery complete. Other tracks remain unchanged.
- Verification: All root/Git links, required numbered sections and diff checks
  passed. Read all promises and packet variants against supplied evidence;
  inspected domain inventory against nine approved G04 outcomes and recorded
  unit checks. This constructed boundary exercise runs no remote transfer,
  service/data restoration or backup verification.
- Remaining: 108 units beginning G05-1.1, then every later row in revision 1.

#### G05-1.1 — Clone remote URLs and tracking configuration

- Done: Began collaboration domain with two independent clones, a bare local
  destination, inspected/renamed remote/upstream config and local-only progress.
- Research/decisions: Before section 1 searched full README remote-tracking/
  relationship coverage; previously read vocabulary owner remains canonical.
  Refined current git-clone bare/no-local/origin setup and git-remote inspection/
  rename semantics. Read Pro Git's actual name/URL/local-remote teaching passages;
  do not copy its dated global pull-default recommendation. Reuse Julia Evans
  original tracking-terminology investigation. JavaScript engines/runtimes/hosts
  calibration transfers layer attribution across similar names and destinations.
- Files touched: New G05-1.1 leaf/domain 05 README, Git README and active LOG.
- Links fixed / added: Existing-content-only track/domain/leaf chain; vocabulary,
  bare/init and identity owners; primary/teaching/practitioner citations and returns.
- Verification: Complete fence passed on Git 2.56.1/Bash 5.3.9. Bare true; Alice
  origin and Bob team pointed at the same scratch repository; branch upstream
  queries differed by local remote name. Rename updated Bob tracking to classroom;
  fetch/push URLs stayed equal. Adding a missing-path remote configured it without
  creating a repository, then removed cleanly. Alice commit changed only local
  main; three baseline ref/content assertions elsewhere stayed fixed. All links,
  numbered sections and diff checks passed. No network/hosted/access test claimed.
- Remaining: 107 units beginning G05-1.2, then every later row in revision 1.

#### G05-1.2 — Fetch refspecs and stale remote-tracking references

- Done: Wrote fetch mapping/FETCH_HEAD evidence, stale-reference prune, restricted
  mapping and remote-default alias repair with preserved local working experiment.
- Research/decisions: Section-1 DRY/vocabulary/clone owners carry forward. Read
  current git-fetch configured mappings/pruning/FETCH_HEAD and git-remote subset/
  default-head controls. Evaluated Pro Git remote-inspection and Julia Evans
  tracking explanations motivate the scenario; current mappings qualify broad
  fetch-all shortcuts. JavaScript holes/undefined calibration transfers distinct
  absence causes: removed remote source versus unrequested reference.
- Files touched: New G05-1.2 leaf, domain 05 README and this active LOG.
- Links fixed / added: Domain entry, clone/integration owners, current primary/
  teaching/practitioner citations and return navigation.
- Verification: Complete fence passed with Git 2.56.1/Bash 5.3.9. Fetch moved
  origin/main/FETCH_HEAD to shared tip while main/index/working baseline and local
  experiment stayed unchanged. Stale obsolete ref persisted then pruned; restricted
  main mapping omitted existing other branch. Default auto-head failed before
  stable target was fetched; added mapping/fetch/retry updated alias only, retaining
  local main/upstream/experiment. Expected prune and missing-ref diagnostics
  inspected. All links, numbered sections and diff checks passed. Fixture seed
  push and bare-HEAD change are local simulation; no hosted migration claimed.
- Remaining: 106 units beginning G05-1.3, then every later row in revision 1.

#### G05-1.3 — Multiple remotes forks and triangular workflows

- Done: Wrote three-repository contributor workflow with explicit learn/integrate/
  publish boundaries and isolated proposal publication/tracking.
- Research/decisions: Section-1 DRY and complete vocabulary ownership carry
  forward. Current git-push refspec/set-upstream and git-remote distinct-destination
  semantics anchor the operation. Read actual forking/contribution passages of
  Pro Git Contributing to a Project for separate publication remote/topic purpose;
  use current commands and no real mail. JavaScript engines/runtimes/hosts
  calibration transfers repository-role versus local-name distinctions.
- Research limitation/recovery: web__run began returning tool-level HTTP 404 on
  open and retry search; alternate connector returned Unknown tool. Direct
  urllib requests returned 403/timeouts. Read current git-push and Pro Git article
  successfully via curl HTML/text extraction instead; GitHub fork page timed out
  and was not freshly read. Hosted relationship/policies are not tested or newly
  asserted; the explicitly labeled local model uses already-read vocabulary.
- Files touched: New G05-1.3 leaf, domain 05 README and this active LOG.
- Links fixed / added: Domain entry, clone/fetch/vocabulary/review owners,
  current primary/teaching citations and return navigation.
- Verification: Complete fence passed on Git 2.56.1/Bash 5.3.9. Origin/upstream
  URLs identified different bare repos; fetched team tip differed from old fork,
  local FF then explicit fork-main push updated only intended boundaries. Topic
  publication/tracking selected origin/co/proposal; contributor ref/content
  matched, team main unchanged and team proposal ref absent. All links, numbered
  sections and diff checks passed. No registered hosted fork/PR/access test.
- Remaining: 105 units beginning G05-2.1, then every later row in revision 1.

#### G05-2.1 — Push destinations and non-fast-forward rejection

- Done: Wrote explicit repository/source/destination selection, a different-files
  two-writer rejection, inspected merge publication and differently named branch
  creation without switching the current branch.
- Research/decisions: Before section 2 searched full README push/rejection/default
  coverage and read the existing relationship/index context. Read current
  https://git-scm.com/docs/git-push selection, output, push rules and fast-forward
  passages from the directly fetched document. Read Pro Git Contributing to a
  Project's actual small-team different-files race; transfer its state progression,
  not historical branch names/strategy or broad pull-default assumptions. Sources
  checked 2026-11-30 via the documented curl fallback. Current 2.56.1 execution
  corroborates behavior. Reuse JavaScript promise-chaining calibration for failure
  boundaries and holes/undefined for distinct observed reference states.
- Files touched: New G05-2.1 leaf, domain 05 README and this active LOG.
- Links fixed / added: Actual section/entry, fetch/triangle/merge/semantic owners,
  current primary/teaching citations and return navigation.
- Verification: Complete fence passed with Git 2.56.1/Bash 5.3.9. Bob's push was
  rejected (fetch first), preserving local Bob and remote Alice tips. Fetch showed
  1/1 divergence; merge had the expected ordered parents and both intended files.
  Dry run retained remote Alice tip; actual push published exact merge while
  Alice's local main stayed fixed. Different-name creation updated co/review only
  while Bob remained on main. All assertions, links, numbered sections and diff
  checks passed. No hosted-policy, WAN performance or reservation claim.
- Remaining: 104 units beginning G05-2.2, then every later row in revision 1.

#### G05-2.2 — Pull as an explicit integration choice

- Done: Wrote independent policy comparisons for behind-only, unconfigured
  divergence, explicit ff-only, merge, rebase and squash, plus dirty merge/rebase
  refusal and preservation. Distinguished learned state from integration result.
- Research/decisions: Section-2 ownership/repo search and evaluated Pro Git
  small-team fetch/inspection reasoning carry forward. Read current
  https://git-scm.com/docs/git-pull selection, ff/rebase/squash and autostash
  passages. Actual 2.56.1 test distinguished unconfigured reconciliation request
  from explicit ff-only refusal; initial squash-only attempt failed with the same
  policy request. Corrected to --no-rebase --squash and removed assumed config
  behavior not demonstrated. No failed attempt reported as passing.
- Documentation cross-check: Raw v2.56.1 source timed out; versioned git-scm
  2.56.0 route redirected to 2.55.0 and showed the same summary. Downloaded and
  extracted matching git-man package (no install), version
  1:2.56.1-0ppa1~ubuntu26.04.1, from the same Git-recommended PPA:
  https://ppa.launchpadcontent.net/git-core/ppa/ubuntu/pool/main/g/git/git-man_2.56.1-0ppa1~ubuntu26.04.1_all.deb
  SHA256 fbb2cd8d9bccbc9fcf77b5f95d0e9c99b204050d065fedf086c2802a176ef438.
  Read git-pull's actual 2.56.1 man DESCRIPTION; it also summarizes default as
  ff-only. Lesson explicitly separates that shorthand from observed diagnostics;
  no claim that the website alone is ahead of installed docs. Reuse JavaScript
  promise-chaining calibration for failure boundaries/retained state.
- Files touched: New G05-2.2 leaf, domain 05 README and this active LOG.
- Links fixed / added: Actual entry and precise fetch/push/stash/interruption
  owners, primary/teaching citations and return navigation.
- Verification: Corrected full fence passed with Git 2.56.1/Bash 5.3.9 across eight
  clones. Refusals learned remote tip without moving local main; FF reused shared
  ID; merge retained ordered parents; rebase replaced local ID with shared parent;
  squash retained HEAD until ordinary single-parent commit, omitting incoming
  ancestry. All successful contents and clean states matched; dirty cases retained
  original index/tip and local edit; shared destination stayed fixed. All root/Git
  links, required headings and diff checks passed; the final prose-only source
  qualification was inspected. No hosted or exhaustive autostash matrix claimed.
- Remaining: 103 units beginning G05-2.3, then every later row in revision 1.

#### G05-2.3 — Coordinated rewritten updates and explicit leases

- Done: Wrote independent explicit/implicit lease experiments, reviewed rewrite
  repair and force-if-includes contrast with retained original/collaborator refs.
- Research/decisions: Section-2 DRY and push/fetch/recovery owners carry forward.
  Read current git-push expected-value/implicit lease/background fetch/force/
  includes-check passages, https://git-scm.com/docs/git-push. Reuse the actually
  inspected proposal-stage Stack Overflow defaults question as misconception
  discovery, not authority: https://stackoverflow.com/questions/30542491/push-force-with-lease-by-default.
  Exact expected-value form is the stable recommended contract; implicit forms
  are labeled experimental and used to demonstrate a failure, not as defaults.
  Manual plus local 2.56.1 fixtures settle the condition/no-op/reflog distinction.
  Reuse JavaScript promise-chaining calibration for retained state after refusal
  and observable failure boundaries. No new hosted approval is implied.
- Files touched: New G05-2.3 leaf, domain 05 README and this active LOG.
- Links fixed / added: Actual entry and precise push/pull/fetch/rescue owners,
  primary/question citations and return navigation.
- Verification: Full fence passed with Git 2.56.1/Bash 5.3.9. Both stale explicit
  pushes refused while retaining collaborator publication; fetch changed tracking
  but not saved expectation. Explicit case transferred supplied collaborator
  addition onto rewrite, verified contents/parent and conditionally published.
  Implicit case includes check refused, then deliberately omitted review.txt via
  implicit lease after fetch; retained local branch still read it. Expected stale,
  includes and missing-path diagnostics inspected. All assertions, links,
  required sections and diff checks passed. No live remote or global alias used.
- Remaining: 102 units beginning G05-3.1, then every later row in revision 1.

#### G05-3.1 — HTTPS SSH credential helpers and identity

- Done: Wrote endpoint/account/attribution/permission diagnosis, dummy helper
  context inspection and offline temporary-key/profile verification. Kept general
  identity/crypto/TLS definitions in their existing vocabulary owners.
- Research/decisions: Before section 3 searched full README access/helper/key
  coverage; read complete identity/AuthN-AuthZ, principal/token, key/trust and TLS
  leaves (reread truncated middle files fully). Read actual gitcredentials request,
  helper-chain/reset, storage and useHttpPath passages, plus Pro Git Credential
  Storage's initial storage comparison. Reject its older every-connection/password
  lifetime generalizations. Sources: https://git-scm.com/docs/gitcredentials and
  https://git-scm.com/book/en/v2/Git-Tools-Credential-Storage. Read OpenSSH config
  Hostname/IdentityFile/IdentitiesOnly/StrictHostKeyChecking at
  https://man.openbsd.org/ssh_config and installed 10.2p1 ssh -G/-T and keygen -y/-l
  man passages. Reuse JavaScript engines/runtimes/hosts calibration for layer
  attribution and holes/undefined for context variation.
- Limitations: GitHub testing-SSH page and its article API timed out (12 seconds
  each); neither was freshly read or used to assert service-specific exit codes,
  account policy or live access. Instructions deliberately refer host-specific
  setup to that host's supported flow; offline checks do not imply authentication.
- Files touched: New G05-3.1 leaf, domain 05 README and this active LOG.
- Links fixed / added: Actual section/entry, precise config/remote/identity/token/
  key/TLS owners, primary/teaching citations and return navigation.
- Verification: First full run passed helper checks but failed key comparison:
  installed ssh-keygen -y retains the public comment. Inspected actual output and
  corrected read to separate that field. Corrected two-fence run passed on Git
  2.56.1/Bash 5.3.9/OpenSSH_10.2p1. Helper request omitted then included path;
  attribution stayed fixed. Derived public fields matched, fingerprint printed,
  effective host/user/key/identities-only/strict checks matched and no known-hosts
  file created. Nonterminal allocation notice during -G was harmless; no network
  operation occurred. All links, required headings and diff checks passed. No
  real helper/keychain/token, account registration or hosted permission verified.
- Remaining: 101 units beginning G05-3.2, then every later row in revision 1.

#### G05-3.2 — Transport and remote failures

- Done: Wrote boundary-based diagnosis, local ls-remote/no-match/missing-repository
  experiments, actual remote deletion denial and five explained constructed
  transport/access/object cards with scoped handoffs.
- Research/decisions: Section-3 repo/identity search carries forward; searched
  Git transport/missing-object/ls-remote coverage and read complete existing network
  diagnosis leaf. Current https://git-scm.com/docs/git-ls-remote DESCRIPTION,
  --exit-code and OUTPUT plus version-matched 2.56.1 git-config receive.denyDeletes/
  denyNonFastForwards and git-fsck DESCRIPTION ground boundaries. Prior primary
  push output and evaluated Julia Evans error-message reasoning carry forward;
  distinguish observations from root causes. JavaScript promise-chaining
  calibration transfers the last established stage and unknown downstream effect.
  Shallow/promisor internals and full integrity repair stay in their later owners.
- Files touched: New G05-3.2 leaf, domain 05 README and this active LOG.
- Links fixed / added: Actual entry, precise access/push/lease/fetch/network owners,
  primary citations and return navigation.
- Verification: Full fence passed with Git 2.56.1/Bash 5.3.9. Existing ref returned
  expected ID; no-match returned 2 with --exit-code versus success without it;
  missing local repo failed and remained absent. Server deletion policy produced
  remote rejected/deletion prohibited; branch tip/local main/clean state stayed
  intact. Expected stderr inspected. Read all five static cards and explained
  handoff against supplied evidence; no live network/hosted identity, corruption
  repair or protocol trace implied. All links, required sections and diff checks
  passed. No server rule bypassed.
- Remaining: 100 units beginning G05-4.1, then every later row in revision 1.

#### G05-4.1 — Resolve a two-clone integration race

- Done: Wrote full collaboration assessment with two publication races, stale
  count evidence, clean linked integration, final report/ancestry/publication
  verification and preserved selected/working/untracked primary inputs.
- Research/decisions: Before section 4 searched repo race/ahead-behind coverage
  and read the actual domain-03 integration assessment to retain its mechanics
  through links rather than repeat its conflict lesson. Evaluated current
  fetch/push/merge/worktree references and Pro Git small-team race source map
  carry forward; the second injected publication tests the no-reservation limit.
  Reuse JavaScript promise-chaining calibration for ordered failure/retained-state
  evidence. Scope is local exchange, not hosted review or deployment.
- Files touched: New G05-4.1 leaf, domain 05 README and this active LOG.
- Links fixed / added: Actual assessment section/entry, precise fetch/push/worktree/
  semantic-verification owners and return navigation.
- Verification: Full fence passed with Git 2.56.1/Bash 5.3.9. Stale count 1/0 became
  1/1 after fetch. First merged report passed 09:00/contact, injected Alice update
  caused second refusal, next merge passed 08:30/contact. All three intended
  source commits remained ancestors; clean tested ID equaled actual shared main
  after successful explicit publication. Shared file reads matched; primary main
  stayed Bob's original ID with selected/unfinished draft and personal note intact.
  Final MM/?? and graph matched; clean linked directory removed with branch retained.
  Expected rejection stderr inspected. All links, required headings and diff
  checks passed. No force, live host, full application suite or service action.
- Remaining: 99 units beginning G05-5.1, then every later row in revision 1.

#### G05-5.1 — Boundaries of remote collaboration

- Done: Wrote domain-ending ownership map and publication/review/clone/service
  packet with disconnected-push and exposed-token variations. Completed all ten
  approved domain-05 leaves; indexes truthfully mark this domain complete.
- Research/decisions: Read actual domain index and precise vocabulary boundary;
  reread JavaScript Fundamentals boundary at its rg-verified section-6 path
  after an initial read used a nonexistent guessed section-7 path. Transfer exact
  owner navigation, not its stale planned-track labels or imperfect links. Reuse
  evaluated current exchange/credential/diagnostic evidence; no new service-policy
  assertion. Future series/protocol/scale/incident owners are prose routes, not
  links to absent lessons. The supplied packet is static reasoning evidence.
- Files touched: New G05-5.1 leaf, domain 05 and Git READMEs, this active LOG.
- Links fixed / added: Actual overlap entry and precise existing owners; domain/
  track completion markers reflect the implemented inventory. Other tracks unchanged.
- Verification: Root/Git links, required numbered sections and git diff --check
  passed. Python inventory matched all ten approved G05 outcomes and each existing
  leaf's domain entry. Read all three promises and packet/variations against
  supplied facts; preserve local test evidence while narrowing review/publication/
  deployment claims appropriately. No live review, deployment or credential
  incident response executed. Per-unit prior labs remain the execution evidence.
- Remaining: 98 units beginning G06-1.1, then every later row in revision 1.

#### G06-1.1 — Rebase selected changes onto a new base

- Done: Began domain 06 with retained-original replay/conflict evidence and
  independent equivalent/newly-empty/intentional-empty policy comparisons.
- Research/decisions: Before section 1 searched full README rebase/empty/fork-point
  coverage; read complete integration/review vocabulary owner again. Read current
  https://git-scm.com/docs/git-rebase DESCRIPTION, merge-side roles, empty policy,
  equivalent-patch/reapply and backend differences. Read actual basic/onto passages
  of https://git-scm.com/book/en/v2/Git-Branching-Rebasing for graph teaching;
  reject universal equal-tree/cleaner-history claims and historical temporary-patch
  implementation shortcuts. Current primary semantics and merge-backend 2.56.1
  execution settle behavior. Reuse JavaScript promise-chaining calibration for
  failure/resumption and holes/undefined for superficially equal states.
- Files touched: New G06-1.1 leaf/domain 06 README; Git README; active LOG.
- Links fixed / added: Existing-content-only track/domain/leaf chain, exact
  vocabulary/interruption/rescue/lease/semantic owners, source citations/returns.
- Verification: Both complete fences passed on Git 2.56.1/Bash 5.3.9. Conflict
  stages matched baseline/main/topic, resolved replay produced two new IDs over
  unchanged main while retained original/base stayed readable; final text/contact
  and clean state matched. Empty fixtures skipped equivalent first patch;
  drop/stop-skip retained one record, keep two, reapply/keep three, all with equal
  final trees and preserved original ref. Inspected actual expected conflict,
  skip/drop and empty-stop diagnostics. All links, required numbered sections
  and diff checks passed. No rewritten publication, full suite or scale timing.
- Remaining: 97 units beginning G06-1.2, then every later row in revision 1.

#### G06-1.2 — Rebase onto and preserve graph intent

- Done: Wrote three independent labs for broad-versus-explicit selection,
  flattening versus recreated merges and worktree-aware related branch updates.
- Research/decisions: Section-1 repo search/ownership carries forward. Read actual
  git-rebase onto/keep-base/fork-point/rebase-merges/cousin/update-refs passages and
  Pro Git's stacked independent topic example; https://git-scm.com/docs/git-rebase
  and https://git-scm.com/book/en/v2/Git-Branching-Rebasing. Read original GitHub
  https://github.blog/open-source/git/highlights-from-git-2-38/ dependent-branch
  section (2022 release context) for review-stack motivation, not whole-article
  review or a mandate to enable its global preference. Current manual and 2.56.1
  fixtures corroborate scope and checked-out exclusion. Reuse JavaScript holes/
  undefined calibration for equal contents/different structure and promise tracing
  for selected-state transitions. No automatic remote publication implied.
- Files touched: New G06-1.2 leaf, domain 06 README and active LOG.
- Links fixed / added: Actual entry, prior replay/merge/worktree/lease owners,
  primary/educational/engineering citations and return navigation.
- Verification: Three full fences passed with Git 2.56.1/Bash 5.3.9. Broad replay
  included server and three records; explicit boundary moved two independent client
  records and omitted server while retaining originals. Flattened head had one
  parent; recreated merge had two/new ID with both parents descended from main,
  equal fixture tree and retained original merge. Update-refs moved middle/alias
  to exact new records; checked-out original branch/worktree stayed at old ID and
  clean, without new-main file. Clean worktree removed retaining branch. All links,
  required headings and diff checks passed. Added inspected source-only motivation
  afterward without changing executable fences. Cousin alternatives/manual
  merge-resolution replay and scale timing are not executed claims.
- Remaining: 96 units beginning G06-2.1, then every later row in revision 1.

#### G06-2.1 — Amend and interactive rebase

- Done: Wrote selected-content amendment with retained author/parent evidence and
  a real interactive reorder/reword/drop/edit plan with original-series comparison.
- Research/decisions: Before section 2 searched full README amend/interactive/
  sequence-editor coverage. Read current git-commit amend/no-edit/reset-author/
  only semantics and git-rebase interactive actions/ordering; read Pro Git
  Rewriting History's last-commit, boundary, oldest-first and reorder/edit passages.
  Sources: https://git-scm.com/docs/git-commit,
  https://git-scm.com/docs/git-rebase,
  https://git-scm.com/book/en/v2/Git-Tools-Rewriting-History. Transfer practical
  progression, not universal object-ID assumptions or uncoordinated shared rewrite
  recipes. Reuse JavaScript promise-chaining calibration for a successful command
  returning at a pending edit and subsequent continuation. Fixed-fixture editor
  scripts exercise actual Git interfaces, not simulated rebase output.
- Files touched: New G06-2.1 leaf, domain 06 README and active LOG.
- Links fixed / added: Actual section/entry, exact selection/reference-scope/
  interruption/lease owners, primary/teaching citations and return navigation.
- Verification: Both full fences passed with Git 2.56.1/Bash 5.3.9. Amendment kept
  parent/author/message, added selected guide and retained old omission/ref. Real
  todo reordered independent guide, reworded settings, dropped experiment and
  stopped cleanly at contact edit. Amended contact then continued; exact three
  subjects/order/base and final contents matched, original four-record series
  retained old contact/experiment, final state clean. Expected missing-path/edit
  messages inspected. All links, numbered sections and diff checks passed. No
  published replacement, production editor automation or signature verification.
- Remaining: 95 units beginning G06-2.2, then every later row in revision 1.

#### G06-2.2 — Split squash fixup and autosquash

- Done: Wrote a mixed-commit split with intentional selected-snapshot failure/
  repair and a fixup+squash autosquash series with rationale retained and checks
  at each resulting boundary. Documented distinct content/message marker choices.
- Research/decisions: Section-2 ownership and selected/reset/interactive owners
  carry forward; searched split/autosquash/fixup coverage. Read actual git-commit
  fixup/amend/reword/squash descriptions, git-rebase autosquash/exec placement and
  Pro Git Rewriting History's splitting passage. Sources:
  https://git-scm.com/docs/git-commit,
  https://git-scm.com/docs/git-rebase,
  https://git-scm.com/book/en/v2/Git-Tools-Rewriting-History. Current primary rules
  and actual 2.56.1 runs corroborate the worked sequence; documented amend/reword
  alternatives are not claimed as additional executions. Reuse JavaScript
  promise-chaining calibration for failure boundary and explicit selected-snapshot
  evidence rather than mental execution.
- Files touched: New G06-2.2 leaf, domain 06 README and active LOG.
- Links fixed / added: Actual entry, exact partial-selection/assessment/reset/
  interactive owners, primary/teaching citations and return navigation.
- Verification: Both full fences passed with Git 2.56.1/Bash 5.3.9. Working check
  passed 09:00/on while incomplete selected opening/guide failed; repaired first
  boundary passed 09:00/off, second 09:00/on. Two records retained exact original
  final tree/ref. Real autosquash moved fixup/confirmation to target, kept contact
  separate, ran two actual exec checks at 08:30 and retained final rationale/
  decision file; final tree equaled original and retained old series. Expected
  mismatch and missing-contact-at-parent diagnostics inspected. All links,
  required headings and diff checks passed. No full application suite, all-marker
  matrix, live publication or speed comparison claimed.
- Remaining: 94 units beginning G06-2.3, then every later row in revision 1.

#### G06-2.3 — Review revised series with range-diff

- Done: Wrote series-versus-final-tree review, a deliberately wrong intermediate
  boundary with equal final files and a correct trailer-only revised series.
- Research/decisions: Section-2 DRY search found no procedural range-diff owner.
  Read actual current range-diff description/range selection, creation-factor,
  merge inclusion, output-stability/example and algorithm passages:
  https://git-scm.com/docs/git-range-diff. Read original GitHub 2.19 range-diff
  introduction only (2018-09-10, updated 2021-03-12),
  https://github.blog/open-source/git/highlights-from-git-2-19/, for the end-state
  comparison gap. Current reference and 2.56.1 output settle options/limits. Read
  matching installed 2.56.1 git-rebase --trailer description; integrates this
  stable feature into its metadata-review owner, with neutral custom trailer
  rather than implied review authority. Reuse JavaScript holes/undefined
  calibration for equal-looking results/different retained records, plus promise
  tracing for actual intermediate acceptance failure.
- Files touched: New G06-2.3 leaf, domain 06 README and active LOG.
- Links fixed / added: Actual entry, precise interactive/split/graph/metadata
  owners, primary/engineering citations and return navigation.
- Verification: Full fence passed with Git 2.56.1/Bash 5.3.9. v1/v2 final diff empty;
  range-diff displayed old removals/new additions for these small unmatched
  patches, as the lesson allows. Direct v1 first checkout passed 09:00 contract;
  v2 first failed it at 08:00 while final v2 passed. v3 --trailer forced replay,
  retained base/two-record boundaries and original v1 ref, added exact parsed
  trailer to both messages, kept final trees equal and passed both behavior
  checks. Second comparison showed matched message-only differences. Final clean
  state, links, required headings and diff checks passed. No stable-output parser,
  merge comparison, live review or scaling benchmark claimed.
- Remaining: 93 units beginning G06-3.1, then every later row in revision 1.

#### G06-3.1 — Cherry-pick and backport individual changes

- Done: Wrote missing-dependency clean-application failure, prerequisite plus
  target-specific conflict adaptation, explicit source annotation and repeated/
  intentionally empty change decisions.
- Research/decisions: Before section 3 searched full README cherry-pick/backport
  coverage; retain interruption/metadata/series owners. Read actual current
  https://git-scm.com/docs/git-cherry-pick description, x/no-commit/mainline,
  empty policies and sequencer controls. Read actual Pro Git Maintaining a
  Project's individual-pick workflow passage,
  https://git-scm.com/book/en/v2/Distributed-Git-Maintaining-a-Project, not its
  whole signing/maintenance chapter. Transfer selected-change purpose, rejecting
  universal date-only/SHA-1 ID explanations. Kernel backport process page timed
  out after 12 seconds and was not read. Current manual plus executed target
  contract establishes guidance; no inaccessible source claim. Reuse JavaScript
  promise-chaining calibration for textual success followed by behavior failure
  and holes/undefined for redundant versus intentionally empty inputs.
- Files touched: New G06-3.1 leaf, domain 06 README and active LOG.
- Links fixed / added: Actual section/entry, exact recovery/replay/metadata/series
  owners, primary/teaching citations and return navigation.
- Verification: Both full fences passed with Git 2.56.1/Bash 5.3.9. Naive -x pick
  recorded source annotation but report failed missing helper. Target prerequisite
  retained old 90 behavior; caller conflict stages matched, adapted result printed
  Receipt:90, exact custom source trailer parsed and source main stayed unchanged
  without source-fix ancestry. Repeated default stopped/skip retained tip; drop
  retained tip; keep made same-tree child; allow-empty transferred intentional
  marker as same-tree child. Expected runtime/conflict/empty diagnostics inspected.
  All links, required headings and diff checks passed. Mainline/no-commit variants
  are documented only; no live backport or supported-release policy verified.
- Remaining: 92 units beginning G06-3.2, then every later row in revision 1.

#### G06-3.2 — Apply patches and preserve commit metadata with am

- Done: Wrote complete local patch exchange comparing raw selected application
  with mailbox series, metadata evidence, pending-message inspection, retry/
  three-way conflict, abort and documented target-specific completion.
- Research/decisions: Section-3 DRY search found no apply/am owner. Read current
  apply destination/check/index/three-way/reject semantics, am metadata/retry/
  continuation/cancellation and format-patch description/selection. Sources:
  https://git-scm.com/docs/git-apply, https://git-scm.com/docs/git-am and
  https://git-scm.com/docs/git-format-patch. Read actual Pro Git Maintaining a
  Project's apply/am/author-committer/conflict passages; retain the useful contrast,
  rejecting legacy-only apply framing and every-am-failure-has-markers shortcut.
  Current required-blob conditions and actual 2.56.1 run control guidance. Reuse
  JavaScript engines/runtimes/hosts calibration for artifact/operation distinctions
  and promise-chaining for context failure versus later three-way conflict.
- Files touched: New G06-3.2 leaf, domain 06 README and active LOG.
- Links fixed / added: Actual entry, precise diff/metadata/backport/interruption
  owners, primary/teaching citations and return navigation.
- Verification: Full fence passed with Git 2.56.1/Bash 5.3.9. Generated two mailbox
  files and inspected first headers/patch. Raw check left clean state; index apply
  retained HEAD until one recipient-authored recording with source-equivalent tree.
  Am retained two subjects/source author/date, changed committer/IDs and matched
  tree. Plain am failed context; retry --3way exposed expected 08:00/09:00 stages;
  abort restored exact target ID/contents/clean state. Reattempt adapted 08:30,
  continued, documented exact trailer and applied contact; final target/base chain
  and clean state matched. Expected diagnostics inspected. All links, required
  sections and diff checks passed. No email, binary/reject-mode matrix, sender
  authentication or live contribution action claimed.
- Remaining: 91 units beginning G06-4.1, then every later row in revision 1.

#### G06-4.1 — Rework a reviewed feature and backport a fix

- Done: Wrote private-series assessment combining reproduced feedback, retained
  reviewed/original heads, fixup folding on advanced main, exact boundary checks,
  old/new range comparison/mapping and narrow maintenance adaptation verification.
- Research/decisions: Before section 4 searched existing reviewed-feature/mapping/
  backport coverage and read current domain index. Evaluated current rebase/
  autosquash/range-diff/cherry-pick source map and original reviewer-purpose inputs
  carry forward through precise owner links. Reuse JavaScript promise-chaining
  calibration for an observed bad boundary followed by repair and independent
  target verification. Feedback is explicitly a constructed packet, not live
  hosted acceptance; publication and supported-release policy remain separate.
- Files touched: New G06-4.1 leaf, domain 06 README and active LOG.
- Links fixed / added: Actual assessment section/entry, exact autosquash/series/
  backport/lease owners and return navigation.
- Verification: Full fence passed with Git 2.56.1/Bash 5.3.9. Baseline passed;
  initial reviewed proposal rejected 09:00; later fixup made tip pass while original
  boundary remained. Actual autosquash/exec verified 08:30/none then 08:30/contact;
  revised two-record series followed exact advanced base and only expected policy
  file differed at tips. Old refs retained, human range comparison inspected and
  actual many-to-one mapping printed. Maintenance pick kept Legacy prefix/no
  contact/no policy, passed report/check, recorded source annotation and left
  proposal/main fixed. Final clean state, links, required headings and diff checks
  passed. No push, actual review approval, release or deployment performed.
- Remaining: 90 units beginning G06-5.1, then every later row in revision 1.

#### G06-5.1 — Boundaries of history editing

- Done: Wrote domain-ending operation/verification map and matching-tree/rejected-
  publication/maintenance-provenance packet with target-check and moved-original
  variations. Completed all nine approved domain-06 leaves.
- Research/decisions: Read current domain index and searched repository-wide
  history-editing/filtering coverage. Reuse previously read JavaScript Fundamentals
  boundary calibration for precise owner navigation, excluding stale planned-track
  claims. Existing primary series/lease/reference/metadata evidence supports this
  synthesis; future investigation/review/release/filtering domains remain explicit
  prose study routes without absent-file links. No new service policy asserted.
- Files touched: New G06-5.1 leaf, domain 06 and Git READMEs, active LOG.
- Links fixed / added: Actual overlap entry and exact existing operational/
  vocabulary owners; domain and track truthfully mark 06 complete.
- Verification: Root/Git links, required numbered sections and git diff --check
  passed. Python inventory matched all nine approved G06 outcomes and actual
  domain entries. Read all three promises and packet variations against stated
  evidence: target check narrows only target uncertainty, and actual IDs override
  backup-like names. No publication/recovery/incident action executed in this
  static exercise. Prior per-unit labs remain actual execution evidence.
- Remaining: 89 units beginning G07-1.1, then every later row in revision 1.

#### G07-1.1 — Revision expressions ancestry and merge bases

- Done: Began investigation domain with verified revision resolution, ordered
  parent navigation, first-parent/all-parent contrast, actual two-base criss-cross
  graph and captured-ID-versus-changing-name evidence.
- Research/decisions: Before section 1 searched full README ancestry/merge-base/
  first-parent/resolution coverage; prior graph/recovery definitions stay linked.
  Read current gitrevisions parent/type syntax, merge-base definition/all/criss-
  cross/ancestor status and Pro Git Revision Selection's actual ancestry examples.
  Sources: https://git-scm.com/docs/gitrevisions,
  https://git-scm.com/docs/git-merge-base,
  https://git-scm.com/book/en/v2/Git-Tools-Revision-Selection. Read installed
  version-matched 2.56.1 rev-parse verify/type/end-of-options and log first-parent
  passages. Do not transfer historical fixed-SHA-1/collision anecdotes or assume
  log ordering proves ancestry. Reuse JavaScript holes/undefined calibration for
  view omission versus actual graph membership and engine/host distinctions for
  changing name versus required recorded object.
- Files touched: New G07-1.1 leaf/domain 07 README, Git README and active LOG.
- Links fixed / added: Actual track/domain/leaf chain, exact merge/basic-view/
  reflog/replay owners, primary/educational citations and returns.
- Verification: Full fence passed with Git 2.56.1/Bash 5.3.9. Ordered parents and
  caret/tilde results matched captured A/C/B IDs. First-parent count/view had
  M1/A/B versus four all-parent records. Two equal-tree opposite-parent merges
  produced exactly A/C best bases, each ancestor of both tips and neither ancestor
  of the other. Verified main resolved; missing candidate refused; later branch
  movement left captured merge inspectable. Expected missing-revision diagnostic
  inspected; final clean state, links, numbered sections and diff checks passed.
  Mermaid graph manually checked against actual captured relationships; no
  timestamp-based inference, remote exchange or scaling claim.
- Remaining: 88 units beginning G07-1.2, then every later row in revision 1.

#### G07-1.2 — Two-dot and three-dot for log and diff

- Done: Wrote commit-set versus file-endpoint comparison, independent main/topic
  fixture, base advancement and actual integration evidence, plus scoped GitHub
  PR/Compare interpretation.
- Research/decisions: Section-1 DRY/ancestry owners carry forward. Read actual
  gitrevisions dotted-set rules, git-diff two-dot endpoint/three-dot base semantics
  and Pro Git Revision Selection double/triple-dot examples. Sources:
  https://git-scm.com/docs/gitrevisions, https://git-scm.com/docs/git-diff,
  https://git-scm.com/book/en/v2/Git-Tools-Revision-Selection. Reuse JavaScript
  holes/undefined calibration for identical syntax/different operations and
  observable comparison scope. Primary behavior plus fixture controls guidance.
- Research service recovery: web__run search succeeded again on this unit after
  the earlier outage. Opened and read current GitHub branch comparison and PR
  reference sections on 2026-11-30:
  https://docs.github.com/en/pull-requests/reference/branches and
  https://docs.github.com/en/pull-requests/reference/pull-requests. Documented
  three-dot focus and PR/Compare possible base differences; do not equate the
  local model with every hosted page or import broad workflow preferences.
  Earlier inaccessible-page limitations remain historical accurate evidence.
- Files touched: New G07-1.2 leaf, domain 07 README and active LOG.
- Links fixed / added: Actual entry, exact ancestry/diff/series/semantic owners,
  current primary/educational/hosted citations and return navigation.
- Verification: Full fence passed with Git 2.56.1/Bash 5.3.9. Directional counts
  1/2 and symmetric 3 matched logs/markers. Endpoint comparison showed contact,
  backward hours and policy deletion; topic three-dot showed contact only, reverse
  showed hours/policy. New main-only commit changed endpoint but not topic-base
  patch. Actual merge retained hours/policy/contact, had expected parents and
  made endpoint/three-dot diffs equal with two topic-range records. Final clean
  state, links, numbered sections and diff checks passed. Hosted claims are freshly
  inspected documentation, not a live PR/UI integration test.
- Remaining: 87 units beginning G07-1.3, then every later row in revision 1.

#### G07-1.3 — Path history renames and simplification

- Done: Wrote inferred rename/threshold comparison and a conflict-resolution
  history whose default path view omits a retained main ancestor; contrasted
  full-history/show-pulls and direct recorded relationships.
- Research/decisions: Section-1 repo search found no existing follow/simplification
  owner. Refined web search around missing file history/TREESAME; read current
  git-log follow, rename and history-simplification/traversal/parent-rewriting
  passages, https://git-scm.com/docs/git-log. Read Chelsea Troy's original
  student-question investigation (2020-05-09, updated 2020-06-04),
  https://chelseatroy.com/2020/05/09/question-how-does-git-detect-renames/.
  Transfer the question-driven experiment and verify-first method, explicitly
  rejecting patch-display-as-storage and incomplete rename/diff-algorithm inference.
  Primary current semantics and local 2.56.1 fixtures settle behavior. Candidate
  GitHub 2.27 highlights URL returned 404 and was not used. Reuse JavaScript holes/
  undefined calibration for omitted display versus actual membership, and prior
  parent/conflict owners for graph inputs without reteaching them.
- Files touched: New G07-1.3 leaf, domain 07 README and active LOG.
- Links fixed / added: Actual entry, precise membership/ancestry/comparison/conflict
  owners, primary/original educational citations and return navigation.
- Verification: Both full fences passed with Git 2.56.1/Bash 5.3.9. Plain new path
  showed two records; follow included both old-name records; 100% threshold omitted
  them; actual move inferred 89% and earlier object text remained readable. Default
  merged-path view omitted main proposal/integration; full-history showed proposal,
  show-pulls showed integrating merge. Captured parent IDs, retained-ancestor test,
  direct old/new contents and clean state matched. Expected conflict output inspected.
  All links, required headings and diff checks passed. No live file-history UI,
  exhaustive rename cases or traversal-performance result claimed.
- Remaining: 86 units beginning G07-2.1, then every later row in revision 1.

#### G07-2.1 — Search history with grep pickaxe and blame

- Done: Wrote snapshot/message/patch search comparison and executable occurrence-
  count versus changed-line fixture, formatting attribution, explicit/configured
  ignore-list behavior and line-range patch tracing without fault attribution.
- Research/decisions: Before section 2 searched topic-specific pickaxe/blame/
  formatting questions and prior repo coverage. Read current git-log grep/S/G and
  git-blame description/ignore/porcelain/line controls; Pro Git Searching's actual
  grep/history-search/line-log passages. Sources: https://git-scm.com/docs/git-log,
  https://git-scm.com/docs/git-blame,
  https://git-scm.com/book/en/v2/Git-Tools-Searching. Read Tekin Suleyman's original
  2020-09-17 formatting-history explanation,
  https://tekin.co.uk/2020/09/ignore-linting-and-formatting-commits-when-running-git-blame,
  for shared-list/local-setting motivation. Current primary rules plus 2.56.1
  execution corroborate it; no unreleased automatic-list or hosted-UI assumption.
  Reuse JavaScript holes/undefined calibration for distinct query subjects with
  similar surface syntax and concrete observable membership. Source/date metadata
  is not authenticated identity or responsibility for a defect.
- Files touched: New G07-2.1 leaf, domain 07 README and active LOG.
- Links fixed / added: Actual section/entry, exact ancestry/path/metadata/semantic
  owners, primary/educational/original citations and return navigation.
- Verification: Full fence passed with Git 2.56.1/Bash 5.3.9. Executed baseline100
  and later120 function; snapshot/message searches matched. Generic S found only
  introduction; specific120 S found behavior change; G included behavior/formatter.
  Ordinary line attribution named formatting even after list creation; whitespace,
  explicit ignore file and configured ignore file attributed exact behavior ID.
  Inspected actual show and line-log patches; formatter record remained readable,
  runtime stayed120 and final state clean. All links, required headings and diff
  checks passed. No root-cause/defect/person-fault or performance claim inferred.
- Remaining: 85 units beginning G07-2.2, then every later row in revision 1.

#### G07-2.2 — Manual and automated bisect

- Done: Wrote verified good/bad/untestable bounds, external deterministic probe,
  observed manual classification plus automated continuation, saved observations
  and ordinary/automatic original/found cleanup checks.
- Research/decisions: Section-2 repo search found only vocabulary-level bisect
  mentions. Read current git-bisect manual/run/status/skip/no-checkout/first-parent/
  reset-when-found controls, https://git-scm.com/docs/git-bisect, and current 2.56.1
  help. Read Christian Couder's first-party Fighting regressions overview,
  automatic-driving and untestable-commit passages (original 2009 context),
  https://git-scm.com/docs/git-bisect-lk2009. A truncated selected passage was
  reread bounded; no whole-article claim or historical maintenance percentages
  transferred. Current primary controls and actual runs settle behavior.
- JavaScript calibration: Read actual Testing and Tooling Essentials 1.2 Anatomy
  of a test AAA naming isolation and determinism and 4.2 Determinism fake timers
  race timeouts retries and flake hygiene in full. Transfer explicit outcome,
  isolated inputs and stable predicate; reject numeric template rules, weak
  timer assertion/stale API labels and universal quarantine/retry prescriptions.
- Files touched: New G07-2.2 leaf, domain 07 README and active LOG.
- Links fixed / added: Actual entry, exact exit/revision/search/worktree owners,
  primary/first-party teaching citations and return navigation.
- Verification: Full fence passed with Git 2.56.1/Bash 5.3.9. Endpoint probes
  returned good0, syntax-unavailable125 and bad1. Known unavailable revision was
  labeled skip after direct observation; manual step classified actual candidate,
  run found exact seeded factor2->3 commit and observations were saved. Ordinary
  reset restored original main/tip. Independent automatic original cleanup restored
  main and removed bad ref; automatic found cleanup retained exact culprit detached
  with search ref removed, then switched back cleanly. Inspected expected syntax
  diagnostic and actual first-bad output. All links, required headings and diff
  checks passed. No replay, broad compiler failure policy or speedup benchmark.
- Remaining: 84 units beginning G07-2.3, then every later row in revision 1.

#### G07-2.3 — Bisect limits and semantic regression

- Done: Wrote controlled unstable-predicate contrast, introduction/fix/reintro
  history, actual skipped-boundary ambiguity and all-parent/first-parent searches
  finding a semantic merge interaction with a verified local repair.
- Research/decisions: Refined section-2 research around flaky/non-monotonic/merge
  limits; read current bisect skip/first-parent controls and Couder's actual
  good-ancestry/merge-base discussion. Read primary research abstract only for
  Bendik/Benes/Cerna Finding Regressions (2017-08-22),
  https://arxiv.org/abs/1708.06623, for multiple regression points, not its algorithm
  or performance evaluation. Read current kernel bisection guide at
  https://www.kernel.org/doc/html/latest/admin-guide/bug-bisect.html for preserved
  configuration, reliable labels and complementary candidate validation; no
  kernel workflow executed. Primary Git sources:
  https://git-scm.com/docs/git-bisect and
  https://git-scm.com/docs/git-bisect-lk2009. Read full existing failure/regression
  vocabulary owner; reuse newly read JavaScript isolation/determinism calibration
  without copying weak retries/timing examples or universal policies.
- Files touched: New G07-2.3 leaf, domain 07 README and active LOG.
- Links fixed / added: Actual entry, exact regression/bisect/semantic/ancestry/
  revert owners, primary/research/operational citations and return navigation.
- Verification: Three full fences passed with Git 2.56.1/Bash 5.3.9. Same-revision
  stateful double produced opposite statuses; not used for classification. Stable
  predicate observed earlier bad and intervening good, then search identified
  exact later reintroduction. Separate skipped syntax boundary produced actual
  inconclusive status2 and both expected candidates/log, then reset cleanly.
  Semantic fixture tested baseline/both parents successfully, clean-text merge
  failed new worker, both search scopes identified exact merge, and new child
  repair passed both receipt checks while original main remained at merge.
  Expected syntax/missing-command/inconclusive diagnostics inspected; all links,
  required headings and diff checks passed. No statistical flake procedure,
  proposed research algorithm, kernel build or production causal claim executed.
- Remaining: 83 units beginning G07-3.1, then every later row in revision 1.

#### G07-3.1 — Diff algorithms context and review limits

- Done: Wrote four-algorithm reconstruction, observed move colors, meaningful
  whitespace-suppression failure and four merge formats with direct result reads.
- Research/decisions: Before section 3 searched full README for algorithms,
  remerge, whitespace and move views; read complete G02 comparison owner and
  actual JavaScript holes/undefined calibration again. Transfer one-condition
  observations and direct membership evidence, not its stale engine claims or
  self-corrections. Read current git-diff algorithm/move/whitespace/context/helper
  passages and git-show merge-format passages on 2026-11-30:
  https://git-scm.com/docs/git-diff and https://git-scm.com/docs/git-show.
  Read James Coglan's original 2017-09-19 patience article's alignment/matching
  examples, https://blog.jcoglan.com/2017/09/19/the-patience-diff-algorithm/;
  transfer unique-anchor motivation, not historical implementation/performance
  promises. Read Taylor Blau's original 2.36 remerge introduction only (2022-04-18,
  updated Apr19), https://github.blog/open-source/git/highlights-from-git-2-36/;
  exclude its historical timing comparison. 2.35 article search found no remerge
  section and was not used. Current manual and actual 2.56.1 output control claims.
- Files touched: New G07-3.1 leaf, domain 07 README and active LOG.
- Links fixed / added: Actual section/entry; exact comparison/range/path/parent/
  semantic/series owners, evaluated source citations and return navigation.
- Verification: Recovered complete LOG in bounded chunks after aggregate tool
  output truncation and confirmed last unit commit 80a9e807/clean state. Three
  full fences passed on Git 2.56.1/Bash 5.3.9. Initial short fixture gave identical
  algorithm patches; strengthened repeated function bodies to expose actual
  Myers/minimal replacement versus patience/histogram relocation. All four
  patches applied to original contents and reconstructed exact recorded tree;
  actual old/new move colors and function outputs matched. Filtered whitespace
  patch was empty while unfiltered comparison differed and stored scripts printed
  distinct labels. Combined merge view omitted one-parent-retained paths; other
  views and direct reads matched stated parents/three files/resolution. Expected
  conflict output inspected; final clean states, links, required sections and
  git diff --check passed. No universal algorithm ranking, original conflict
  transcript, broad behavior equivalence or timing benchmark claimed.
- Remaining: 82 units beginning G07-3.2, then every later row in revision 1.

#### G07-3.2 — Explain a regression through an evidence packet

- Done: Wrote source/range/query/observation packet, exact boundary and controlled
  arithmetic correction, explained report and source-versus-release limitations.
- Research/decisions: Section-3 DRY search exposed existing vocabulary owners;
  read full reproduction/hypothesis and reproducible-issue leaves and linked them
  rather than reteaching their terminology. Read Zeller's current published
  Introduction to Debugging scientific-method/prediction/observation passages
  (page last-change 2024-10-15), https://www.debuggingbook.org/html/Intro_Debugging.html,
  and Chris Jones's original Google SRE chapter theory/common-pitfalls/problem-
  report passages, https://sre.google/sre-book/effective-troubleshooting/.
  Transfer discriminating experiment and correlation limits, not the Python
  parsing exercise, production procedures or universal diagnosis terminology.
  GNU Shell Arithmetic node timed out and was not retrieved; actual Bash 5.3.9
  fixture directly demonstrates the supplied small integer arithmetic. Prior
  current log/show/ancestry semantics and JavaScript explicit-contract/isolation
  calibration carry forward. No monetary-system implementation is recommended.
- Files touched: New G07-3.2 leaf, domain 07 README and active LOG.
- Links fixed / added: Actual entry, exact hypothesis/report/search/bisect/view
  owners, primary educational/practitioner citations and return navigation.
- Verification: Full fence passed on Git 2.56.1/Bash 5.3.9. Pickaxe found exact
  rearrangement; ordinary blame named later formatter. Previous and parent
  outputs199, candidate/affected190, one-expression correction199; contrasting
  round-number100 and corrected zero0 passed. Saved four-record range, source
  IDs/environment, actual observations, candidate patch and correction; main
  stayed affected while correction child was clean. Strengthened observation
  helper to resolve parent expressions to full IDs and reran successfully. Read
  all report fields and both static variations against actual limits. All links,
  required headings and git diff --check passed. No artifact/deployment/exposure,
  other runtime, large-number behavior or full regression suite claimed.
- Remaining: 81 units beginning G07-4.1, then every later row in revision 1.

#### G07-4.1 — Find and explain a seeded regression

- Done: Wrote integrative investigation assessment, acceptance criteria, full
  isolated solution, retained evidence and reasoned interview answer/rubric.
- Research/decisions: Before section 4 searched complete README for seeded
  regression/status-selection coverage and read existing bisect owner fully.
  Reuse its current primary classifier protocol plus evaluated Zeller/Google
  experiment reasoning through exact links; general failure/report vocabulary
  stays in its owners. JavaScript explicit-contract/isolation calibration carries
  forward. New application combines renamed paths, misleading annotation, stable
  input expectations and worktree preservation rather than repeating command
  explanations. Literal-versus-pattern behavior is directly exercised on Bash
  5.3.9; no general production input-validation claim is made.
- Files touched: New G07-4.1 leaf, domain 07 README and active LOG.
- Links fixed / added: Actual assessment section/entry; exact failure, worktree,
  path, classifier, search-limit, evidence and view owners plus return navigation.
- Verification: Full fence passed on Git 2.56.1/Bash 5.3.9. Baseline/mixed2 and
  affected/mixed5 verified; followed path exposed old name, ordinary blame named
  formatter. Actual bisect found exact substring-pattern introduction; saved log
  and unfiltered patch, reset and directly retested parent/candidate. Approved-only4
  passed even at bad boundary; unapproved-only3 exposed selection. Narrow child
  correction from affected tip passed mixed2/approved4/unapproved0 and recorded
  cleanly. Removed clean investigation directory retaining correction branch;
  primary main ID, selected/working notes and untracked reminder all retained
  exact asserted values with MM/?? state. Expected bad-output diagnostics inspected.
  Promises/rubric/uncertainty reviewed; all links, required headings and
  git diff --check passed. No skipped-history mode, live issue/release, full
  production regression suite or timing benchmark executed.
- Remaining: 80 units beginning G07-5.1, then every later row in revision 1.

#### G07-5.1 — Boundaries of history investigation

- Done: Wrote domain-ending ownership map, source/workflow/runtime/measurement
  distinctions and constructed mixed-evidence handoff with artifact and skipped-
  boundary variations. Completed all ten approved domain-07 leaves.
- Research/decisions: Read complete current domain index, actual JavaScript
  Fundamentals boundary and existing collaboration/release vocabulary boundary.
  Transfer precise owner navigation, excluding stale planned-track wording and
  imperfect historical reference links. Reuse evaluated current command and
  experimental-reasoning evidence rather than introduce new service policy.
  Existing operational/hypothesis owners are linked; upcoming hosted, release,
  scale and integrity domains remain prose routes without absent-file links.
- Files touched: New G07-5.1 leaf, domain 07 and Git READMEs, active LOG.
- Links fixed / added: Actual boundary section/entry, precise existing query/
  classifier/view/report/preparation/recovery/series/lease/vocabulary routes.
  Domain and track completion markers now reflect actual inventory.
- Verification: Root/Git links, required numbered sections and git diff --check
  passed. Python inventory matched all ten G07 outcomes and their domain links.
  Read each promise and packet variation against stated evidence: artifact mapping
  does not establish deployment, and skipped-boundary ambiguity stays explicit.
  This is a static reasoning exercise; no live release, deployment, integrity
  recovery or performance measurement executed. Prior unit labs remain actual
  execution evidence; no other track changed.
- Remaining: 79 units beginning G08-1.1, then every later row in revision 1.

#### G08-1.1 — Repository creation visibility and collaborator access

- Done: Began hosted-collaboration domain with owner/visibility/import decisions,
  current personal/organization access comparison, documented creation/invitation
  procedures, constructed access packet and executed local import. Published only
  this actual leaf in new domain/track navigation.
- Research/decisions: Before section 1 searched full README visibility/role/access
  coverage; read full existing branches/forks vocabulary (reread truncated opening)
  and principal/role/permission owner. JavaScript engines/runtimes/hosts calibration
  supplies layer distinctions; local workflows stay in domain05. Current GitHub
  docs read on 2026-11-30: repositories creating-a-new-repository, about-repositories,
  setting-repository-visibility, personal permission-levels and inviting-collaborators,
  and organizations repository-roles-for-an-organization. Canonical URLs are cited
  in the leaf. An old personal-permissions URL was inaccessible; searched and read
  actual current repository-access-and-collaboration route instead. One attempted
  click failed; no claim it supplied content. A guessed security-folder read failed;
  rg found/read actual Security Identity and Privacy owner.
- Current stable integration: Role matrix now includes Moderate. Read its original
  GA notice https://github.blog/changelog/2026-10-28-moderate-role-for-github-issues-generally-available/
  (Oct28, availability update Nov12). Integrate here under existing approved access
  outcome, covered by standing in-track recommendation approval. Read Jon Peck's
  original collaboration-readiness guide's visibility/role passages only (2023-08-04,
  updated2024-05-14), https://github.blog/enterprise-software/collaboration/a-checklist-and-guide-to-get-your-repository-collaboration-ready/.
  Transfer purposeful access design; reject universal private/internal preferences,
  old five-role list and shorthand organization-wide internal audience. Current
  primary docs control eligibility/permissions. No full-guide review claim.
- Files touched: New G08-1.1 leaf/domain08 README; Git README; active LOG.
- Links fixed / added: Actual track/domain/leaf navigation; exact identity, roles,
  licensing, remote, fork, diagnosis and evidence owners plus primary citations.
- Verification: Full local Bash fence passed on Git2.56.1/Bash5.3.9: explicit empty
  destination received exact source ID, upstream matched origin/main, independent
  fresh transfer clone matched ID/README and primary was clean. All links, required
  headings and git diff --check passed; inspected three promises, documented web
  steps and four role cards against current primary pages. Hosted creation, account
  login, real invitations, effective permission changes and organization/enterprise
  enforcement were not executed or authorized against an actual account. They are
  labeled documentation procedures/constructed evidence, not live integration tests.
- Remaining: 78 units beginning G08-1.2, then every later row in revision 1.

#### G08-1.2 — GitHub CLI and web workflows

- Done: Wrote tool/authentication/effective-target guidance, executed offline
  help/no-account contrast, documented explicit repository/issue/PR reads and
  classified local/hosted/credential effects including current logout behavior.
- Research/decisions: Section-1 full repo CLI/env search found only orientation;
  reused credential/access owners. Reread full JavaScript Node essentials for
  executable/version/context diagnosis; reject stale calendar/runtime assumptions.
  Read current cli.github.com manual sections for auth login/status/logout,
  environment/exit-codes, repo view, issue list, pr view/checkout/create and project
  installation/2.106.0 release record. URLs cited inline. Current expiring preference,
  status refresh/no-refresh, JSON status semantics, PR checkout worktree and OAuth
  revocation belong here at initial authorship, within standing approved scope.
  Authenticated procedures are explicitly distinguished from offline execution.
- Runtime: System gh absent. Official latest-release API and release page identified
  2.106.0 published2026-11-25. Direct release archive timed out30s; API asset route
  timed out25s; neither supplied an executable. Official apt Packages index at
  https://cli.github.com/packages/dists/stable/main/binary-amd64/Packages identified
  pool/main/g/gh/gh_2.106.0_amd64.deb. Downloaded from that official package URL,
  SHA256 d76d387b8fe7619b9b7bfdf40883fa2b38f6e80cf773a3f4b1fcd5e8070ab346
  matched index; extracted with dpkg-deb under /tmp/tutorial-gh-runtime/current,
  no system installation. Executed version2.106.0. Digest matching is not an
  attestation/signature verification claim. Git runtime remains separately2.56.1.
- Source evaluation: Read Mislav Marohnic's original Scripting with GitHub CLI
  selected API/structured-output passages (2021-03-11, updatedMay14),
  https://github.blog/engineering/engineering-principles/scripting-with-github-cli/.
  Transfer selected-data motivation, not old table-scraping alias or general PAT/
  automation prescriptions. Search discovered read-file/read-dir release claims;
  actual2.106.0 read-file help explicitly says preview, so excluded from stable
  default teaching. Search snippets were discovery, not fresh whole-page reads.
- Files touched: New G08-1.2 leaf, domain08 README and active LOG.
- Links fixed / added: Actual entry, precise role/credential/failure/worktree/view
  owners, current CLI reference and original engineering citations, returns.
- Verification: Complete Bash fence passed with CLI2.106.0/Git2.56.1/Bash5.3.9.
  Empty isolated config plus cleared token variables yielded ordinary status1,
  JSON status0 with empty hosts, and repo read refusal4. All seven help commands
  succeeded and named current fields/flags were present. Inspected expected
  diagnostics; no normal credentials read/changed, authenticated API request,
  browser login, checkout of hosted PR, hosted write or logout/revocation executed.
  Authenticated console procedure is documentation-checked only, not a passed live
  run; constructed JSON is clearly labeled with descriptive invalid ID. Read all
  four promises and effects table against primary semantics. All root/Git links,
  required sections and git diff --check passed.
- Remaining: 77 units beginning G08-2.1, then every later row in revision 1.

### User-requested repository synchronization — 2026-12-01

- Done: At the user's explicit "sync git with remote" instruction, fetched origin,
  merged origin/tutorial-quality-reset and pushed the combined current branch.
  This is a requested publication exception to ordinary local-only authorship.
- Evidence: Clean starting checkout at d5ba01e1; actual fetched divergence67 local/
  90 remote commits. Common ancestor3c827091; remote changes were AgentEngineering
  plus root README, with only README.md overlapping local changed paths. Merge
  0977851e retained parents d5ba01e1 and53aced9f and merged root navigation cleanly.
  No force update, rebase or unrelated branch publication.
- Files/context: Merge imported the remote AgentEngineering track and its root
  row39, moving Mentor Capstone to40. Git track contents remained byte-identical
  to first parent; PROMPT/AGENTS/workflow/skills were unchanged. This sync is not
  authorship or a quality-review claim for the imported track.
- Verification: Merge whitespace check, all root/Git links/required sections,
  both parent ancestry checks and both root track entries passed. Push succeeded;
  direct ls-remote equaled0977851edf4e407b4f7114300ac4a7f5a81111bc and local tracking
  comparison was0/0 with clean status. No imported application tests were rerun.
- Continuation: Same approved EXECUTION phase, Session3 remains open; 66 teaching
  leaves complete, 77 remain, beginning G08-2.1. The sync request does not authorize
  ongoing automatic pushes of later tutorial commits. Client date is now2026-12-01.

#### G08-2.1 — Issues branches forks and a first pull request

- Done: Wrote context/issue/scope decisions, documented fork/shared-repository
  contribution routes, executed recorded proposal/body preparation, and taught
  precise base/head targeting, conditional issue closure and fork synchronization.
- Research/decisions: Before section 2 searched complete prior README coverage;
  read full triangular workflow and integration/review vocabulary owners. After
  requested sync, searched newly imported AgentEngineering content for PR/fork
  mechanics; found no procedural owner to replace this track's scope. Reuse
  JavaScript state-transition/observable-difference calibration and current
  credential/CLI owners. Hosted creation remains documentation-only, separately
  labeled from the executed local proposal and static reading variation.
- Sources: Current GitHub fork-a-repo, create-from-fork, syncing-a-fork, forks
  reference, PR creation/reference and issue-linking pages read on2026-11-30/
  2026-12-01; final canonical URLs cited in leaf. CLI2.106.0 create help establishes
  explicit user-owned head/body-file behavior and organization-head limitation.
  Read original Open Source Guides how-to-contribute gathering-context/issue/PR
  passages; transfer purposeful communication/project policy, not mandatory issue
  rituals, broad public-work assumptions or fixed follow-up intervals. Current
  primary references and local run settle actual command behavior.
- Current policy refinement: Read original2026-02-13 PR-access release note,
  https://github.blog/changelog/2026-02-13-new-repository-settings-for-configuring-pull-request-access/,
  for disabled/collaborator-only PR creation; do not promise every public repository
  accepts external PRs. Guessed managing-pull-request-settings route was inaccessible
  and click failed; neither supplies evidence. Current stacked-PR overview was
  also read for later section2 integration ownership: same-repository requirement,
  no cross-fork stack, extension/UI/rebase model. Full operational refinement/GA
  corroboration remains for G08-2.3; no extension installed or stack run here.
- Files touched: New G08-2.1 leaf, domain08 README and active LOG.
- Links fixed / added: Actual contributor section/entry; precise issue/triangle/
  range/CLI/preparation/publication/vocabulary owners, evaluated sources/returns.
- Verification: Full local fence passed on Git2.56.1/Bash5.3.9. Baseline report10:00,
  proposal09:00; exactly guide/hours changed in one commit, main stayed captured
  base, detached clean recorded checkout returned09:00 and matching guide. Body,
  actual IDs and proposal patch saved outside repository; clean review directory
  removed and primary clean. All links, required headings and git diff --check
  passed. Reviewed four promises, comparison card, documented web/CLI procedures
  and static H1->H2 variation against actual scope. No hosted fork/PR/issue,
  invitation, maintainer-edit grant, issue closure, server-side sync or CI run
  executed; no external publication beyond the separately requested repo sync.
- Remaining: 76 units beginning G08-2.2, then every later row in revision 1.

#### G08-2.2 — Review a pull request and respond to feedback

- Done: Wrote current-head review workflow, missed-capacity-boundary reproduction,
  actionable required/optional feedback, author follow-up and refreshed local
  review, plus documented hosted decision/submission and response semantics.
- Research/decisions: Section-2 full repo search found the existing review-feedback
  vocabulary owner; read it in full and linked general terminology there. Read
  Google Engineering Practices original looking-for and comment-writing pages
  (functionality/tests/style/severity/reasoning), checked2026-12-01; transfer
  discriminating checks and clear intent, not universal test/cleanup mandates or
  Google-specific process. Sources: https://google.github.io/eng-practices/review/reviewer/looking-for.html
  and https://google.github.io/eng-practices/review/reviewer/comments.html.
  JavaScript explicit-contract/isolation and promise state-transition calibration
  carry forward. The constructed review never sends messages or grants approval.
- Primary sources: Read current GitHub PR-reviews reference, review-proposed-changes
  web procedure, commenting and incorporating-feedback pages on2026-12-01; URLs
  cited in leaf. Old review URL inaccessible; searched and read current how-tos
  route. Read actual pending/submitted, Viewed, request-changes enforcement,
  stale-approval, suggestion-commit and conversation-resolution passages. Current
  CLI2.106.0 checkout/worktree help carries forward. Enforcement configuration
  remains section3 ownership; this unit explains its effect boundary only.
- Files touched: New G08-2.2 leaf, domain08 README and active LOG.
- Links fixed / added: Actual entry; precise feedback, first-PR, CLI, view,
  semantic-integration and lease owners; evaluated primary/engineering citations.
- Verification: Full local fence passed on Git2.56.1/Bash5.3.9. Original inclusive
  capacity accepted2; proposed prefix head passed1/3 but returned Decision:wait
  for2. Direct diff verified line2 finding and constructed feedback distinguished
  required boundary correction from optional naming. Author child restored -le
  and added meaningful1/2/3 contract checks; reviewer checkout remained exact old
  failed ID until explicit refresh, then all three passed on clean recorded head.
  Main stayed baseline, original reviewed ref retained and clean review directory
  removed. Promises, evidence limits and static changed-rule variation inspected;
  all links, required headings and git diff --check passed. No live PR checkout,
  review/comment notification, approval, suggestion application, branch-rule
  enforcement or merge executed; documented procedures are not live test claims.
- Remaining: 75 units beginning G08-2.3, then every later row in revision 1.

#### G08-2.3 — Merge squash rebase and update-branch choices

- Done: Reconciled the unlogged partial lesson and its domain index, compared
  three integration records with equal trees, demonstrated a head update and
  post-squash follow-up, and distinguished close/revert proposals from accepted
  source compensation. Same approved EXECUTION phase; no new gate is pending.
- Recovery/context: Read the complete 2490-line LOG in bounded chunks, current
  policy/skill/workflow/quality files, root/track/domain indexes and actual partial
  leaf. Verified all 143 approved rows and all 68 previously completed leaves
  against tracked disk paths and per-file Git history. Re-read JavaScript index
  and full holes/undefined lesson for equal-looking results with distinct state;
  reject its stale engine/performance claims and compressed self-corrections.
  The latest requested sync published through 8b9be652; later commits remain local.
- Research/decisions: Prior unit research inspected current GitHub merge reference,
  merge/close/revert and head-update procedures plus CLI merge/update-branch help.
  Reopened merge reference, head-update and revert pages on2026-12-01; primary
  URLs are cited in the leaf. Reused evaluated Fowler branching-pattern reasoning
  for policy trade-offs. GitHub rebase always creates new IDs/committer metadata
  and drops initially empty commits; the executed nonempty local fixture models
  graphs, not every hosted metadata rule. Local mechanics remain in03/04/06/07.
- Files touched: New G08-2.3 leaf, domain08 README and this active LOG.
- Links fixed / added: Actual contributor entry and four promises; precise merge,
  replay, review, revision-range, lease and revert owners plus primary citations.
- Verification: Re-executed the complete Bash fence with Git2.56.1/Bash5.3.9 on
  Linux. All three entire trees and reports matched; first-parent counts1/1/2,
  ordered merge parents, squash non-ancestry and two new replay records passed.
  Base-to-head merge retained main; old-topic post-squash comparison repeated
  hours/guide while fresh transfer proposed only access.txt. Source refs stayed
  fixed and final checkout was clean. Expected squash/no-commit output inspected.
  All root/Git links, numbered required sections and git diff --check passed.
  Inspected four promises and S/H/R decision packet; no live hosted merge/update,
  auto-merge, queue, close, revert, empty-commit experiment or deployment executed.
- Remaining: 74 units beginning G08-3.1, then every later row in revision 1.

### Curriculum revision 2 — current stacked pull-request integration

- Phase/approval: Same approved EXECUTION phase. User's2026-10-22 standing approval
  explicitly covers later in-track recommendations/additions. Presented this
  concrete addition in commentary on2026-12-01; no renewed approval is required.
  Preserve every original revision1 row and its order, inserting the one new row
  below after G08-2.3 and before G08-3.1. Total144 leaves; domain08 has13 leaves.
- Reason: GitHub's2026-10-06 GA notice confirms native stacks on all github.com
  plans. Treat this stable capability in the initial contributor-workflow owner;
  do not bury it in merge-methods or postpone it to a later catch-up domain.
  No Enterprise Server availability inference from the github.com announcement.

| Unit | Section | Planned leaf and observable outcome |
|---|---|---|
| G08-2.4 | 2. Contributor workflow | Dependent branches and stacked pull requests — choose layer base/head/trunk, reproduce dependent-layer checks and a cascading update, create/link a stack through documented hosted procedures, and assess partial merges and review/check scope. |

- Prerequisites/boundaries: G08-2.1–2.3 and existing G06-1.2 own local rebase range
  selection, G05-2.3 owns rewritten publication. This addition owns hosted stack
  relationships and their review/update consequences, not a second general rebase
  tutorial. Governance and Actions mechanics remain G08-3/G11 owners.
- Source map: Checked2026-12-01 actual GitHub about-stacked-prs, creating-stacked-
  pull-requests and reference/stacked-pull-requests pages; same-repository chain,
  web linking, trunk evaluation, linearity and merge scope. Read original GA
  changelog https://github.blog/changelog/2026-10-06-stacked-pull-requests-generally-available/;
  establishes stable status and narrowly retained unchanged-diff approvals; reject
  promotional productivity percentages as universal teaching evidence. Read
  github/gh-stack README installation/quick-start/local-tracking passages; extension
  is separate, not an installed core CLI command. No extension installed/run.
  Read Tobias Krug's original2026-10-10 report (checkedOct14),
  https://www.tobiaskrug.com/blog/stacked-pull-requests-in-practice, through tip-CI
  and tree-comparison passages. Transfer its question about intermediate versus
  final checks, not its repository-specific release/queue/issue assumptions;
  current primary reference and a new local fixture corroborate bounded claims.
- Verification plan: Execute a two-layer helper/caller fixture. Show an initially
  valid stack, a changed lower-layer interface and stale upper base, then an exact
  cascading relocation whose clean textual replay fails behavior. Correct/recheck
  both layers, retain original IDs and distinguish local evidence from hosted
  stack creation/automatic rebase. Check promises, required sections and navigation.
- Recovery: 69 leaves verified/committed through G08-2.3 (a4a1428c). Remaining75:
  G08-2.4 above, then all74 original pending rows G08-3.1 through G15-4.1. Future
  references to revision2 mean this complete delta plus unchanged revision1 tables.

#### G08-2.4 — Dependent branches and stacked pull requests

- Done: Implemented revision2's added leaf, dependency/base/trunk comparison,
  actual stale-layer/cascading-update failure and repair, documentation-only
  hosted creation/update steps, partial-merge scope and constructed check packet.
- Research/decisions: Revision2 source evaluation above applies. Read full G06-1.2
  owner; repository-wide concept search found no other hosted-stack procedural
  owner. Broad stack-word search was noisy/truncated; focused Git/PR matches and
  actual local replay owner establish reuse. JavaScript holes/undefined calibration
  carries forward for unchanged-looking patch versus different dependency state.
  Keep local mechanisms there and hosted relationships here. Extension README
  selected installation/quick-start/local-tracking passages were read, not the
  entire project; no extension installation or version execution is claimed.
- Files touched: New G08-2.4 leaf, domain08 README and active LOG.
- Links fixed / added: Actual added contributor entry/four promises; precise
  replay, review, integration, semantic-check and publication owners plus sources.
- Verification: Complete Bash fence passed on Git2.56.1/Bash5.3.9. Initial caller
  passed Open:09:00; lower interface change passed its own check while upper's
  base stayed at old lower. Rebased two lower records onto advanced trunk and
  exactly one upper record onto new lower; no unmerged entries but expected
  missing-opening diagnostic/report failure. Corrected child passed both checks,
  upper comparison contained exactly check-report.sh/report.sh, original upper
  and main stayed fixed, policy remained present and final checkout was clean.
  Required-section/navigation checks and git diff --check passed. Read all four
  promises and failed-middle-layer packet against current reference. No hosted
  stack/link/rebase/partial merge, extension, CI or approval-retention test ran.
- Remaining: 74 units beginning G08-3.1 through G15-4.1 in original revision1;
  70 of144 revision2 leaves are verified/committed after this unit commit.

#### G08-3.1 — Branch protections rulesets and bypass policy

- Done: Wrote classic selection versus ruleset aggregation, target/actor/state
  diagnosis, bounded bypass design, complete layered-policy packet/variations and
  an explicitly unexecuted sandbox enforcement procedure.
- Research/decisions: Before section3 searched full README ruleset/protection/
  CODEOWNERS coverage; read actual G05 remote-failure owner and full principal/
  permission vocabulary owner. JavaScript holes/undefined calibration carries
  forward for saved configuration versus observed effective state. Read current
  GitHub about-protected-branches, managing-a-branch-protection-rule, about-rulesets,
  creating-rulesets-for-a-repository and managing-rulesets-for-a-repository;
  actual URLs cited inline. Read Enterprise Cloud creation status passages for
  Evaluate, not a promise of availability on every plan. A broader retrieved regex
  example contains suspect guidance and is not adopted; metadata regexes are
  outside this leaf. All primary claims checked2026-12-01.
- Practitioner input: Read Patrick Knight's original2023-07-24 repository-rules
  article actual motivation and layered bot/For-all example via targeted passage
  lookup; source URL cited. Transfer invariant-versus-exception design, rejecting
  universal bot check bypass, promotional assurance and old universal eligibility.
  Current docs control defaults, modes, pattern matching and permissions. Search
  discovered audits/theses but their full bodies were not inspected or used.
- Files touched: New G08-3.1 leaf, domain08 README and active LOG.
- Links fixed / added: Actual governance section/entry/four promises; precise
  role/access, review, remote outcome and stack-trunk owners plus primary sources.
- Verification: Root/Git relative links, contiguous required headings and
  git diff --check passed. Manually applied every packet row and both disabled/
  classic variations to the stated rules. Read four promises against the lesson
  and checked hosted procedure against current creation/insight references.
  No Bash executable fence, live GitHub configuration, rejection/bypass attempt,
  Rule Insights read or policy timing measurement is claimed. Reused local
  deletion-denial evidence remains explicitly separate in its original owner.
- Remaining: 73 revision2 units beginning G08-3.2, then every later original row.

#### G08-3.2 — CODEOWNERS required reviews and status checks

- Done: Wrote ownership/base-file inspection, eligible owner versus required
  approvals, current team-review rules, check identity/revision diagnosis and a
  constructed stale-approval/wrong-source/test-merge packet with skipped variation.
- Research/decisions: Section3 repo-wide overlap search and read authority owners
  carry forward. Read current GitHub about-code-owners, available-rules-for-rulesets,
  status-checks and troubleshooting-required-status-checks pages on2026-12-01.
  Old required-review route was inaccessible; current available-rules review
  passages supply the needed primary behavior instead. Cited canonical URLs;
  reject troubleshooting page's obsolete Node12/14/16 example and do not copy it.
  Additional unattributed-agent approval/secret-scanning rules are explicitly
  preview in the source and are excluded from stable defaults here.
- Current stable integration/source evaluation: Read original2026-02-17 required
  reviewer GA notice; integrate designated-team counts/path exclusions into this
  topical owner, with organization-team scope and no personal-repository claim.
  Read only Lulla/Kula/Treude study abstract, arXiv2512.05551v3 revised2026-11-11;
  transfer designated-versus-contribution ownership question, not a causal speed
  guarantee or claim the full empirical method was reviewed. Reuse JavaScript
  observable-state and review-contract calibration; this demonstration inspects
  Git bytes, not a homegrown replacement CODEOWNERS evaluator.
- Files touched: New G08-3.2 leaf, domain08 README and active LOG.
- Links fixed / added: Actual entry/four promises, precise governance/review/
  recorded-content/stack owners plus current primary and research citations.
- Verification: Complete Bash fence passed on Git2.56.1/Bash5.3.9. Captured base
  retained four ownership lines; head proposed a different one-line policy;
  exactly CODEOWNERS/access.md changed, main remained base and checkout clean.
  Actual output matches both stored files; no routing/parser claim inferred.
  All root/Git links, numbered required sections and git diff --check passed.
  Inspected four promises, pattern example, policy packet and skipped variation
  against documentation. Corrected wording to identify last pusher rather than
  commit author. No live owner routing, approval dismissal, workflow/check-suite,
  status publication, required-team enforcement or timing test executed.
- Remaining: 72 revision2 units beginning G08-3.3, then every later original row.

#### G08-3.3 — Merge queues and combined-change checks

- Done: Wrote candidate-source reasoning, executed individually-green/combined-
  failing allocation model, retained rejected history and verified revised B,
  documented merge_group evidence and bounded queue eligibility/lifecycle.
- Research/decisions: Repo-wide queue/group search found only contextual mentions;
  read full semantic integration owner and reuse its mechanics by precise link.
  Read current GitHub managing-a-merge-queue and merging-a-pull-request-with-a-
  merge-queue pages, then actual events-that-trigger-workflows merge_group section
  via find. URLs cited inline, checked2026-12-01. Read Will Smythe/Lawrence Gripper
  original2024-03-06 internal adoption article actual train problems, phased
  rollout and group-testing passages; transfer coordination reasoning, not its
  deployment model, historical throughput/33-percent result or guarantee all
  faults are prevented. Primary current docs and local contract control claims.
  JavaScript contract/isolation calibration carries forward; trigger fragment
  deliberately labeled incomplete, with full Actions implementation owned by11.
- Files touched: New G08-3.3 leaf, domain08 README and active LOG.
- Links fixed / added: Actual entry/four promises; precise semantic, check,
  stack, result-record and race owners plus primary/engineering citations.
- Verification: Complete Bash fence passed on Git2.56.1/Bash5.3.9. Baseline total2,
  A/B individual totals3 and A candidate3 passed budget3. Clean combined candidate
  totaled4 and failed while main stayed baseline. Accepted exact tested A, then
  transferred original B still failed4; supplied renegotiated one-slot B passed3
  retaining express mode/A2/budget3. Final main matched tested revised ID; old B
  and rejected candidate refs stayed fixed and checkout clean. All root/Git links,
  numbered sections and git diff --check passed. Inspected promises, docs-only
  trigger and hosted steps; no actual queue, event, CI, auto-merge, deployment,
  third-party runner or timing benchmark ran. No universal throughput claim.
- Remaining: 71 revision2 units beginning G08-4.1, then every later original row.

#### G08-4.1 — README contribution guides templates and repository community

- Done: Wrote document responsibilities, complete fresh-clone onboarding/check
  example with Markdown issue/PR templates, community ownership/default-file
  distinctions and a constructed inherited-doc/unmonitored-channel repair packet.
- Research/decisions: Before section4 searched full README CONTRIBUTING/template/
  community coverage; only an unrelated language shape example appeared. Read
  full reproducible-issue and licensing vocabulary leaves (reread truncated
  licensing opening) and JavaScript Fundamentals boundary for precise ownership.
  Existing contract/isolation calibration carries forward; this leaf adds
  actual newcomer/file placement rather than repeat full reporting definitions.
  Read current GitHub contributor-guidelines, configuring-issue-templates,
  PR-template, default-community-file, security-policy and code-of-conduct pages;
  canonical URLs cited inline. Read issue-form syntax and configuration preview
  notices: YAML forms remain explicitly public preview on2026-12-01, so selected
  stable Markdown templates rather than silently recommending preview defaults.
- Source evaluation: Read Open Source Guides Building Welcoming Communities
  actual entry-doc, contribution-friction, responsiveness and private-report
  passages. Transfer discoverability and realistic process, rejecting fixed
  response deadlines, public-everything framing and unsupported causal speed
  claims. Security-policy old route redirected to current how-tos path, read
  relevant setup passage. No template creates a real inbox, legal license or
  service integration; no new license recommendation was made.
- Files touched: New G08-4.1 leaf, domain08 README and active LOG.
- Links fixed / added: Actual communication section/entry/three promises; precise
  contribution, report, review, gate and licensing owners plus current sources.
- Verification: Complete Bash fence passed on Git2.56.1/Bash5.3.9. Committed eight
  supplied project files; independent --no-local clone retained exact recorded ID,
  README output matched09:00 and documented check passed. Deliberate hours10:00
  failed; restored09:00 passed and clone stayed clean. Both template files existed.
  Required sections/navigation and git diff --check passed. Read promises and
  community packet against docs and actual output. Hosted chooser/population,
  cross-platform onboarding, private reporting, moderation, licensing decisions
  and real issue/PR submission remain unexecuted; no general speed claim.
- Remaining: 70 revision2 units beginning G08-4.2, then every later original row.

#### G08-4.2 — Issues projects discussions and documentation publishing

- Done: Wrote bounded work-record/Discussion choices, sub-issue versus dependency
  use, Project views/field ownership/visibility, Wiki versus Pages publication
  boundaries, documentation-only setup and constructed S7/S6/W7 handoff variations.
- Research/decisions: Section4 entire-repo GitHub Pages/Projects/Discussions/Wiki
  search found no canonical procedural owner. Read full dependency/DoD/handoff
  vocabulary owner; reuse general meaning there, adding actual hosted record
  relationships here. JavaScript distinction/ownership calibration and evaluated
  Open Source Guides transparency/discoverability reasoning carry forward.
  Read current GitHub about-issues, issue-dependencies, about-projects,
  about-discussions, what-is-github-pages, publishing-source, about-wikis and
  adding/editing-wiki-pages. Read actual issue-fields scope/visibility/migration
  passages and canonical Project visibility page; initial managing-your-projects
  plural URL failed, search found/read singular managing-your-project route.
  Read Enterprise Cloud Pages visibility conditions rather than assume private
  source means private site. All checked2026-12-01; cited actual canonical URLs.
- Scope decisions: Current issue fields are distinguished from project-specific
  fields in their proper initial topic; no schema/automation deep dive. Discussion
  workflow events and source security remain11. Wikis use separate .wiki.git
  history, Pages is static publication; no backend runtime or project-management
  course introduced. Preview issue forms stay optional per prior unit; no guessed
  service mutation or future-owner link published.
- Files touched: New G08-4.2 leaf, domain08 README and active LOG.
- Links fixed / added: Actual entry/four promises; precise community, first-PR,
  repository audience and handoff owners plus primary sources.
- Verification: Root/Git relative links, numbered required sections and
  git diff --check passed. Read all four promises, documented setup and each
  D7/I7/P7/S7/S6/W7 packet conclusion/variation against supplied evidence and
  current sources. This is a static decision exercise, not executed issue/Project/
  Discussion creation, field automation, Wiki cloning, Pages build/publication,
  audience test or timing benchmark. A successful deployment variation still
  explicitly leaves reader/link verification rather than inventing that result.
- Remaining: 69 revision2 units beginning G08-5.1, then every later original row.

#### G08-5.1 — Review and integrate a realistic contributor change

- Done: Wrote assessment acceptance criteria, complete local upstream/fork/
  contributor/reviewer solution, actual misleading-check failure, focused author
  correction, refreshed review, verified local integration and explained rubric.
- Research/decisions: Section5 full-repo assessment/stale-feedback search found
  contextual evidence owners, not another Git review assessment. Read full G08-2.2
  and JavaScript test-anatomy leaf; transfer requirement-focused assertions and
  isolated state, rejecting numeric AAA quotas, weak naming absolutes and stale
  runtime assumptions. Current evaluated review, source/range, check, ruleset and
  integration source maps carry forward through precise existing owner links;
  no new hosted-policy claim or test framework is introduced. Source visibility
  of new commits is separated from worktree refresh; local bare relationships
  remain a model rather than a registered GitHub fork or actual PR.
- Files touched: New G08-5.1 leaf, domain08 README and active LOG.
- Links fixed / added: Actual assessment section/entry/four promises; precise
  target, review, worktree, merge, gate, queue and comparison owners.
- Verification: Initial full run reached H2 checks then failed at unsupported
  worktree --create-branch. Corrected to documented -b and reran entire fence on
  Git2.56.1/Bash5.3.9 successfully. H1 old-hours check passed while requested09:00
  report failed; H2 corrected hours/checks and removed unrelated final-tree debug.
  Reviewer stayed H1 until captured H2 checkout. Three-dot changed-file list
  exactly check/guide/hours; combined merge retained ordered current-base/H2
  parents, passed guide/data/report09:00+desk and excluded debug. Local upstream
  equaled tested merge; fork proposal stayed H2. Reviewer local main, selected/
  unfinished note and reminder remained exact with MM/??; clean worktrees removed.
  Root/Git links, required numbered sections and git diff --check passed.
  Read promises, draft feedback, rubric and requirement/base variations against
  evidence. Hosted target correction, eligible approval, app check, enforcement,
  queue and deployment remain explicitly unexecuted; no failed run called a pass.
- Remaining: 68 revision2 units beginning G08-6.1, then every later original row.

#### G08-6.1 — Boundaries of hosted collaboration

- Done: Wrote precise domain ownership map, source/enforcement/release/runtime
  boundaries and constructed squash/draft-review/disabled-rule handoff with
  current-check/artifact variations. All13 revision2 domain08 leaves are present;
  domain/track indexes truthfully mark this domain complete.
- Research/decisions: Read complete current domain index and previous actual
  investigation boundary; focused repository ownership search retained existing
  operational owners. Reuse already-read JavaScript Fundamentals boundary for
  exact navigation, excluding stale future-track/technical shortcuts. Current
  evaluated hosted/access/review/merge/rules/check sources carry forward; this
  synthesis introduces no new service policy. Release09, automation11 and
  custody14 remain explicit prose routes until their actual lessons exist.
- Files touched: New G08-6.1 leaf; domain08 README, Git README and active LOG.
- Links fixed / added: Actual boundary entry/three promises and precise existing
  hosted/operational/vocabulary owners. Domain date now describes the actual
  Nov30–Dec1 reference checks. Root Git entry remains in progress for full track.
- Verification: Root/Git links, contiguous required headings and
  git diff --check passed. Python inventory matched all13 revision2 G08 rows
  against actual leaf files and domain entries. Read all promises, handoff and
  two variations for supported source versus missing workflow/delivery evidence.
  This leaf runs no Git, hosted gate, release, deployment or benchmark. Earlier
  per-unit labs remain the actual execution evidence; no other track changed.
- Remaining: 67 revision2 units: all original revision1 rows G09-1.1 through
  G15-4.1. Total77 of144 leaves complete after this unit commit. Continue the same
  approved EXECUTION phase across domains; Session3 remains open, no approval gate.

#### G09-1.1 — Trunk-based feature-branch and release-branch workflows

- Done: Began domain09 with integration/review/support distinctions, justified
  policy comparison, concrete Service/Library policy exercise and changed-
  constraint variations. Published only this existing leaf/domain in navigation.
- Research/decisions: Before section1 searched all README trunk/Gitflow/release/
  feature-branch coverage; read full collaboration/release boundary and CI/CD/
  environment vocabulary owners. Keep definitions and local operations there.
  JavaScript distinction/ownership calibration carries forward; this unit asks
  for reasoned policy decisions, not another branch-command walkthrough.
  Read current GitHub flow page plus Fowler2020-05-28 article actual integration-
  frequency, feature-comparison and release-branch passages. Transfer separation
  of cadence and support, not its stronger universal preference/rate assertions.
- Specialist source evaluation: Read trunkbaseddevelopment.com introduction,
  short-lived-feature-branches and branch-for-release actual relevant passages on
  2026-12-01; URLs cited. Transfer timely review, limited divergence and selective
  maintenance. Reject universal team-size/two-day/one-developer quotas, agent
  productivity claims, guarantee of healthy builds, erroneous universal stash
  single-commit shortcut and blanket fix-only-on-trunk rule. Its old-line-only
  exception informs the explicit variation, not a personnel-blame narrative.
  Read Vincent Driessen's original2010 model structure plus2020-03-05 reflection;
  transfer context-specific simplicity, not branch-equals-production assumptions
  or a requirement to adopt all Gitflow roles. Current Git/GitHub operational
  owners validate mechanics and source-versus-delivery limits.
- Files touched: New G09-1.1 leaf/domain09 README; Git README and active LOG.
- Links fixed / added: Track/domain/actual-leaf chain, precise review/gate/queue/
  transfer/delivery vocabulary owners and selected primary/practitioner sources.
- Verification: Root/Git links, contiguous numbered required sections and
  git diff --check passed. Read all four promises, team constraints, concrete
  choices and changed-support/review/old-defect variations for explicit premises,
  costs and owner boundaries. This is a static policy exercise; no branch,
  integration, feature flag, release/deployment or performance test executed.
  Current scope remains revision2; no other root track was started.
- Remaining: 66 revision2 units beginning G09-1.2, then every later original row.

#### G09-1.2 — Backport and hotfix maintenance across versions

- Done: Wrote applicability/support matrix, executed main plus two maintained
  layout/output corrections, per-target ledger and urgent/old-line-only decisions.
- Research/decisions: Section1 repo search found G06 canonical mechanics; read
  that full leaf and full support-lifecycle vocabulary owner. Reuse conflict/
  empty/pick mechanisms there; new outcome is per-line applicability, preserved
  contracts, adaptation evidence and remaining release work. JavaScript explicit-
  contract/isolation calibration carries forward. Read actual Go MinorReleases
  tracking/approval/target passages and current kernel stable admission/
  prerequisite/equivalent-adaptation/forward-coverage passages on2026-12-01:
  https://go.dev/wiki/MinorReleases and
  https://www.kernel.org/doc/html/latest/process/stable-kernel-rules.html.
  Transfer traceable target decisions; reject old Go version examples as current
  support facts, Gerrit/mail commands as GitHub defaults, kernel numeric patch/
  review quotas and a universal main-first rule. No mail or external submission.
- Files touched: New G09-1.2 leaf, domain09 README and active LOG.
- Links fixed / added: Actual entry/four promises; precise policy/transfer/
  worktree/review/support owners and primary project-process citations.
- Verification: Initial run failed because git mv already selected old-path
  removal and subsequent add explicitly named absent math.sh. Removed that
  redundant path, guarded selection and reran full fence successfully on
  Git2.56.1/Bash5.3.9. All three lines' old2+2 checks passed while2+3 exposed4
  instead of5. Main corrected expression/checks; support2 focused pick and
  support1 legacy-layout adaptation each passed2+2,2+3,0+3 with original label.
  Parent IDs, no next-major file on support lines, exact source trailer, unchanged
  main/retired refs and final clean checkouts passed. Captured each resulting ID;
  all root/Git links, required headings and git diff --check passed. Read promises,
  ledger and target-only variation against evidence. No claim of hosted approval,
  release, consumer upgrade, all-input arithmetic support or speed benchmark.
- Remaining: 65 revision2 units beginning G09-2.1, then every later original row.

#### G09-2.1 — Lightweight annotated and signed tags

- Done: Wrote tag-name/object/commit distinctions, executed creation/local SSH
  verification and independent publication/replacement-refusal/new-version labs,
  then explained coordinated version correction and consumer/source limits.
- Research/decisions: Before section2 searched entire README annotated/signed/
  verify-tag coverage; existing vocabulary was the only conceptual owner. Read
  full artifact/signature evidence leaf; keep general trust/provenance there.
  JavaScript holes/undefined calibration carries forward for similar-looking
  names resolving to distinct records. Read actual current git-tag description,
  backend/options and retagging discussion, git-push tag/follow-tags selections,
  git-config SSH allowed-signers passages and Pro Git Tagging's create/inspect/
  share sections. Primary URLs cited; checked2026-12-01. Transfer Pro Git's
  observable sequence, rejecting loose-file storage shorthand, all-tags-after-pull
  promise and OpenPGP-only assumptions. Full trust cases remain G09-2.2.
- Runtime: Confirmed OpenSSH_10.2p1 Ubuntu-2ubuntu3.8, OpenSSL3.5.5 alongside
  separate Git2.56.1/Bash5.3.9. Synthetic Ed25519 key/trust file existed only in
  this lab and were removed afterward; no real key/agent/account was used.
- Files touched: New G09-2.1 leaf, domain09 README and active LOG.
- Links fixed / added: Actual version-record section/entry/three promises;
  precise revision, push/fetch, metadata and artifact-evidence owners plus sources.
- Verification: Both complete Bash fences passed. Lightweight directly named
  selected commit; annotation/signed tag objects differed while resolving to it.
  Signed verification passed under explicit allowed key; unsigned annotation
  correctly failed. Advancing main preserved all tag IDs and old10:00 contents.
  Explicit branch push omitted tag; explicit tag publication reached reader.
  Deliberate local replacement push refused, preserving server/reader original;
  exact old tag object restored and new v1.0.1 fetched with corrected contents.
  Follow-tags also published extra reachable annotation, excluded lightweight;
  deleting private label retained main. Expected signing/unsigned/refusal output
  inspected. Root/Git links, required headings and git diff --check passed.
  Read promises and publication guidance; no force remote tag update, real trust
  enrollment, hosted badge/release/build/deployment or timing claim.
- Remaining: 64 revision2 units beginning G09-2.2, then every later original row.

#### G09-2.2 — Commit and tag signing trust decisions

- Done: Wrote signed-subject/authority decisions, executed separate trust,
  behavior, revocation, rewritten-record and signed-tag/unsigned-commit cases,
  and scoped hosted verification/persistent-record interpretation.
- Research/decisions: Section2 signature/revocation search retained prior tag,
  attribution and artifact owners; read full key-management vocabulary owner.
  Existing JavaScript observed-state and explicit-contract calibration carries
  forward. Read current GitHub about-commit-signature-verification and signing-
  commits pages on2026-12-01; guessed verifying-signatures URL was inaccessible,
  so no claim it supplied evidence. Read version-matched verify-commit manual
  and current Git SSH allowed-signers/revocation configuration. Older man summary
  says GPG; current config and actual SSH execution establish chosen backend.
- Source evaluation: Read Danilo Bargen's original2021-11-16 SSH-signatures article
  (updated2025-03-31), https://blog.dbrgn.ch/2021/11/16/git-ssh-signatures/.
  Transfer create-versus-verify diagnosis, not deprecated raw-key spelling,
  public-key/agent assumptions or historical support as a substitute for current
  versions. Current Git config controls exact trust semantics. GitHub persistent
  verification is explicitly scoped to commits/network and not generalized to
  tags. Ordinary PR rebase-and-merge and native stack rebase are separate current
  operations; do not reconcile their signing rules by treating them as one button.
- Files touched: New G09-2.2 leaf, domain09 README and active LOG.
- Links fixed / added: Actual entry/four promises; precise tag, metadata,
  transport, artifact, key-management, integration/stack and governance owners.
- Verification: Complete fence passed with Git2.56.1/Bash5.3.9/OpenSSH10.2p1.
  A-signed Wrong report verified but failed Ready contract; corrected child passed
  both independently. B record returned failure under A store with No principal
  matched, then passed distinct B store. A revocation file caused actual failure;
  restoring original lab policy passed without changing original main. Unsigned
  amend differed in ID with equal tree and failed verification. Signed tag over
  unsigned marker verified while target commit did not. Main/source behavior and
  clean state preserved; temporary keys/stores removed. Expected diagnostics and
  exit-status branches inspected. Root/Git links, headings and git diff --check
  passed. Read promises and artifact packet; no hosted badge/key enrollment,
  persistent-record/revocation integration, release, real custody or speed claim.
- Remaining: 63 revision2 units beginning G09-2.3, then every later original row.

#### G09-2.3 — Describe versions and assemble release notes

- Done: Wrote previous/candidate selection, readable-source identity contrasts,
  executed candidate-range/report evidence and consumer-note/compatibility
  reasoning, then documented generated-note reconciliation without publication.
- Research/decisions: Section2 entire-repo describe/changelog search found only
  conceptual release owners; read full SemVer/compatibility leaf and reuse it.
  Existing JavaScript holes/undefined and explicit-contract calibration carries
  forward. Read current git-describe description/options/search strategy and
  GitHub automatically-generated-release-notes selection/configuration passages
  on2026-12-01; canonical URLs cited in leaf. First broad retrieval was truncated;
  relevant passages were reread in bounded views before use. Current Git manual
  and actual2.56.1 execution control tag/range/local-state behavior.
- Source evaluation: Read Keep a Changelog1.1.0 actual principles, commit-log
  distinction, deprecation and correction passages, https://keepachangelog.com/en/1.1.0/.
  Transfer consumer-oriented curation and Unreleased reconciliation; reject its
  dated GitHub discoverability/no-comparison-link claim and universal format
  opinions. Current primary generated-note docs supply hosted behavior. Training
  numeric tags are not claimed as independently justified SemVer releases.
- Files touched: New G09-2.3 leaf, domain09 README and active LOG.
- Links fixed / added: Actual entry/four promises; precise range, revision, tag,
  SemVer, backport and evidence owners plus selected source citations.
- Verification: Complete fence passed with Git2.56.1/Bash5.3.9. Candidate exact
  description versus advanced-main one-record suffix passed; lightweight exact
  match required inclusion, unrelated v99 was not ancestor. Tracked edit produced
  dirty suffix while untracked reminder did not; restored clean state. Four full
  range records versus two first-parent records and exactly README/access/contact
  changed paths passed. Selected candidate worktree printed Open:10:00 Contact:desk,
  contained access and excluded future; full IDs/tag records/source observations
  retained outside repository. Main remained advanced and clean; linked directory
  removed. All links, required headings and git diff --check passed. Read promises,
  note draft and wrong-range/feature-count exercise against evidence. No hosted
  generation/save/release, build, deployment, all-consumer or timing test claimed.
- Remaining: 62 revision2 units beginning G09-3.1, then every later original row.

#### G09-3.1 — GitHub releases assets and immutable releases

- Done: Wrote source/archive/asset/release/deployment distinctions, executed
  packaging and damaged-transfer evidence, documented draft/publication race
  checks and current immutable-release/attestation scope with behavior variation.
- Research/decisions: Before section3 searched entire README release-asset/
  immutable/archive coverage; reread full artifact/provenance vocabulary owner.
  Existing JavaScript observed-state and contract/isolation calibration carries
  forward. Read current GitHub about-releases, managing-releases, immutable-
  releases, prevent-release-changes and verify-release-integrity pages; canonical
  URLs cited in leaf, checked2026-12-01. Read git-archive description/options and
  actual CLI2.106.0 create/verify/verify-asset help. Broad combined search output
  was truncated; relied on bounded rereads and executed help for adopted claims.
- Source evaluation: Read original2025-10-28 GA notice's actual protection/
  enablement/verification passages, rejecting promotional secure/trustworthy
  guarantees and superseded preview status. Read koistya's first-hand2026-09-02
  github/docs issue45718 actual measured-field table, declared untested fields
  and linked correction closure. Transfer metadata-versus-locked-subject question;
  current primary docs corroborate prerelease/latest editability. Do not treat
  that community experiment as our own hosted test or extend untested API fields.
- Files touched: New G09-3.1 leaf, domain09 README and active LOG.
- Links fixed / added: Actual published-release section/entry/four promises;
  precise artifact, tags, notes, signing, access and delivery owners plus sources.
- Verification: Complete fence passed with Git2.56.1/Bash5.3.9/GNUtar1.35 and
  uutils sha256sum0.10.0. Explicit-source TAR and generated standalone Bash asset
  extracted separately and both printed09:00; asset required no hours.txt. Both
  retained digests passed, appended synthetic transfer damage failed only asset,
  restored original passed. Source ID/BUILD-INFO/digests saved outside repository;
  main stayed selected source and clean. Expected checksum warning inspected.
  All links, required headings and git diff --check passed. Read promises,
  documentation-only draft/verification commands and behavior-failure packet
  against actual limits. No hosted draft/upload/publish/policy/attestation check,
  compiled binary, authenticated provenance, deployment or speed test executed.
- Remaining: 61 revision2 units beginning G09-3.2, then every later original row.

#### G09-3.2 — Correct a bad release and communicate recovery

- Done: Wrote affected-identity preservation, mitigation/source/distribution/state
  decisions, executed compensation/new-package evidence and a scoped correction
  notice with still-defective-package variation.
- Research/decisions: Section3 repo-wide rollback/withdrawal search found the
  existing boundary owner; reread it fully and retain its source/data distinction.
  Current release protection/management and prior evaluated Keep a Changelog
  correction/withdrawn-entry passages carry forward through precise citations.
  Read SemVer2.0.0 unchanged-content rule and actual accidental-incompatible-
  release FAQs on2026-12-01; do not infer every emergency needs a patch increment.
  Read Dinah McNutt's original Google SRE Release Engineering chapter introduction,
  identified-build/repeatable-process/operational coordination passages, not the
  entire chapter or a present Google deployment-policy audit. Transfer explicit
  artifact/process decisions, not internal tools, universal cadence or automatic
  safety claims. JavaScript explicit-contract/failure-tracing calibration applies.
- Files touched: New G09-3.2 leaf, domain09 README and active LOG.
- Links fixed / added: Actual entry/four promises; precise revert, assets,
  candidate-notes, support, maintenance and source/operational vocabulary owners.
- Verification: Complete fence passed twice with Git2.56.1/Bash5.3.9/tar1.35 and
  uutils sha256sum0.10.0; second run follows prose/output-spacing clarification.
  Defective equal-input check passed, unequal inputs returned4 rather than5;
  compensating child preserved later guide, exact parent and bad ancestry while
  passing2+2,2+3,0+3. New archive returned5, old archive remained4 with original
  digest/tag/commit unchanged, external ledger still Recorded-total:4. Final
  main clean. All links, required headings and git diff --check passed. Read
  notice/decision table/variation against actual scope. An initial prose patch
  missed a wrapped line and made no change; corrected specific phrases directly.
  No hosted release/registry deletion or withdrawal, immutable enforcement,
  consumer installation, production data correction or recovery-time test ran.
- Remaining: 60 revision2 units beginning G09-4.1, then every later original row.

#### G09-4.1 — Maintain two supported versions through a hotfix

- Done: Wrote integrative acceptance criteria, full multi-worktree main/two-line
  correction and candidate-package solution, per-line packets, rollback critique,
  changed-support/contract variations and a concrete outcome-based review rubric.
- Research/decisions: Before section4 searched existing supported-version/
  release-packet/hotfix coverage; reused actual domain policy, backport, tag,
  notes, asset and correction owners through precise links. Their evaluated
  current primary/project-process source maps carry forward; this assessment
  adds integration, not new hosted behavior or another command reference. Reread
  full JavaScript test-anatomy leaf; transfer requirement-focused isolation and
  discriminating boundaries, rejecting numeric AAA quotas/naming absolutes.
  Existing support and operational-recovery vocabulary boundaries remain owners.
- Files touched: New G09-4.1 leaf, domain09 README and active LOG.
- Links fixed / added: Actual assessment section/entry/four promises; precise
  policy, maintenance, worktree, transfer, notes, assets, correction and support
  routes. No absent future lesson or live hosted action was introduced.
- Verification: Full fence passed twice with Git2.56.1/Bash5.3.9/tar1.35 and
  uutils sha256sum0.10.0; second run follows output/prose-spacing clarification.
  Both seeded support checkouts rejected capacity-boundary input2 as expected.
  Mainline fix, focused line2 pick and explicitly annotated legacy adaptation
  passed requests1/2/3 with exact per-version formats. Target parents/source
  annotation/non-ancestry, old tags unchanged, maintenance next-major exclusion
  and clean target checkouts passed. Main FF equaled tested child and retained
  selected/working draft, recorded baseline and untracked reminder. Both tagged
  archives extracted independently, passed same contracts and digest checks;
  per-line IDs/ranges/notes/digests saved outside repository. Expected mismatch
  stderr and final MM/?? inspected; linked directories removed. Links, required
  headings and git diff --check passed. Read rubric/claim/variations against
  supplied policy. No real review, hosted release/attestation, installation,
  request replay, data reconciliation or timing test claimed.
- Remaining: 59 revision2 units beginning G09-5.1, then every later original row.

#### G09-5.1 — Boundaries of release maintenance

- Done: Wrote precise policy/source/signature/notes/asset/recovery ownership map,
  build/registry/runtime responsibility boundaries and a mixed release claim
  packet with corrected-download and observed-instance variations. All nine
  approved domain09 leaves are now implemented; domain/track mark09 complete.
- Research/decisions: Read complete current domain index, actual JavaScript
  Fundamentals boundary and focused repository-wide release/provenance coverage.
  Transfer precise owner navigation, excluding stale planned-track labels and
  imperfect links. Current evaluated tag/signing/release evidence and existing
  artifact/support/source-versus-delivery vocabulary remain canonical. This
  synthesis introduces no new version-sensitive operations or service claims;
  upcoming composition/automation/internals/scale/custody owners remain explicit
  prose study routes without links to absent lessons.
- Files touched: New G09-5.1 leaf, domain09 and Git READMEs, active LOG.
- Links fixed / added: Actual boundary entry/three promises and precise existing
  owners; complete marker reflects all nine actual files rather than a partial
  section. Root track remains in progress; no other track changed.
- Verification: Root/Git relative links, contiguous numbered required sections
  and git diff --check passed. Python matched all nine approved G09 rows against
  actual paths/domain entries and verified prior eight leaves have unit history;
  total86 of144 teaching leaves now exist. Read promises/table/packet and both
  variations against supplied evidence: digest association resolves only that
  download, instance observation only that instance/probe. This static exercise
  executes no Git example, hosted publication/verification, deployment, registry
  operation, state reconciliation or timing test. Earlier per-unit labs remain
  the actual execution evidence.
- Remaining: 58 revision2 units: G10-1.1 through G15-4.1 in original revision1.
  Same approved EXECUTION phase across domains; Session3 remains open, no gate.

#### G10-1.1 — Attributes line endings encodings and normalization

- Done: Began domain10 with effective path policy, index/checkout byte contrasts,
  binary preservation, declared UTF-16 conversion, scoped tracked normalization
  and actual-client support decisions. Created existing-content-only navigation.
- Research/decisions: Before section1 searched all README newline/encoding/
  normalization coverage; read full text/Unicode vocabulary owner. Existing
  JavaScript holes/undefined calibration applies to equal-looking display with
  different underlying states. Read version-matched2.56.1 gitattributes precedence,
  text/eol, normalization and working-tree-encoding passages plus add renormalize
  semantics; current web references confirm the topic and are cited inline.
  Do not repeat the manual's March2018 alternative-client list as a present
  implementation support matrix. Test actual team clients; this run covers Git.
- Source evaluation: Read Kevin Shu's original2023-04-28 DEV normalization account
  actual index/workspace/eol and repair passages plus later discussion through
  contradictory broad conversion comments. Transfer diagnostic question and
  eol view, rejecting false autocrlf=false-cancels-all-conversion shorthand,
  editor/OS absolutes and bulk display-parser delete/reset repair. Current manual
  and executed byte comparisons settle selected behavior; no claim to a live
  Windows/macOS or alternative-client compatibility test.
- Files touched: New G10-1.1 leaf/domain10 README; Git README; active LOG.
- Links fixed / added: Actual track/domain/leaf navigation and four promises;
  precise encoding, ignore, comparison, config, whitespace and attribution owners.
- Verification: First aggregate checker masked a failed earlier fence because
  the last fence succeeded. Actual first-fence trace identified transient-only
  autocrlf checkout followed by different status config; fixed by persisting
  the fresh clone's setting. Also made override path absolute for the correct
  repository. A Python patch attempt had a syntax error and changed nothing;
  corrected with apply_patch. Tightened scratch verifier to stop on each fence's
  nonzero status, then both full fences passed with Git2.56.1/Bash5.3.9.
  Index LF versus unchanged working CRLF, fresh explicit LF/CRLF, UTF-8 internal
  versus exact UTF-16LE working bytes and unchanged binary passed. Effective
  local override observed then removed; fresh clone clean. Policy-only old CRLF
  remained until explicit renormalize, which selected only attributes/notes;
  historical/working bytes and untracked draft remained. Expected conversion
  warnings inspected. All links, headings and git diff --check passed. No
  speed, cross-platform or all-client support claim. Prior multi-fence labs are
  being rechecked under the tightened verifier before advancing.
- Verification follow-up: Reran all21 implemented leaves with multiple Bash
  fences under the tightened stop-after-failed-fence verifier; all21 passed,
  including the20 prior leaves and this unit. Current Git runtime and isolated
  configuration retained; CLI path made available where relevant. One initial
  audit invocation's yielded session metadata was not retained, so its completion
  was not counted; repeated with retained session32641 and observed exit0/full
  pass inventory. This rerun resolves the earlier masking concern for prior
  multi-fence examples, not a new whole-track editorial review. No prior lesson
  or closed log was changed. Scratch verifier remains outside the repository.
- Remaining: 57 revision2 units beginning G10-1.2, then every later original row.

#### G10-1.2 — Case sensitivity permissions symlinks and filenames

- Done: Wrote filesystem-versus-recorded-name diagnosis, executed preserved-content
  collision/rename/fresh-clone and mode/link-representation contrasts, then
  supplied filename-policy review cards with actual platform-test limitations.
- Research/decisions: Section1 full-repo case/symlink/executable search found the
  canonical G02 entry-mode owner; read it and full file/path/link vocabulary.
  Existing JavaScript holes/undefined calibration supports distinct recorded and
  physical states. Read current Git config ignoreCase/fileMode/symlinks and
  protectHFS/protectNTFS/precomposeUnicode passages on2026-12-01; URLs cited.
  Microsoft's naming reference actual reserved-device, trailing-space/period
  and namespace/path-limit passages establish Windows guidance, not a local run.
  Apple Disk Utility primary page returned429; alternate en-us route inaccessible,
  so no claim of freshly read Apple content or a universal APFS configuration.
- Source evaluation: Read Ole Begemann's original2025-12-16 case-rename experiment
  actual setup, plain-rename versus explicit Git rename and consumer-package
  failure reasoning, https://oleb.net/2025/git-mv-case-change/. Transfer recorded-
  spelling and fresh-clone questions; retain its declared case-insensitive macOS
  context rather than treating every volume/OS identically. Current primary
  config plus Linux experiments corroborate bounded teaching. No Windows/macOS
  native checkout or implementation compatibility matrix was executed.
- Files touched: New G10-1.2 leaf, domain10 README and active LOG.
- Links fixed / added: Actual entry/four promises; precise mode, file/link,
  representation, config, lifecycle and line-ending owners plus primary sources.
- Verification: Both complete fences passed under tightened per-fence verifier
  with Git2.56.1/Bash5.3.9 on actual case-sensitive Linux filesystem. Two distinct
  case-colliding documents recorded; expected missing README report failed,
  deliberate renames retained both contents and exact selected membership;
  independent fresh clone matched fixed ID/content/report and clean status.
  Native link/executable worked; chmod removal with filemode=false hid mode-only
  change while direct execution failed and Bash invocation passed. Observing mode
  again exposed100755->100644; restoring permissions cleaned checkout. Explicit
  symlinks=false clone materialized target spelling as ordinary file, re-add
  retained120000/index/ID and clean state. Expected missing-file/permission
  stderr inspected. Links, required headings and git diff --check passed; final
  mode-label spacing correction is prose-only. Read static filename cards and
  four promises against source/evidence limits. No platform remount, protection
  bypass, actual Windows/macOS or performance test claimed.
- Remaining: 56 revision2 units beginning G10-1.3, then every later original row.

#### G10-1.3 — Diff merge and clean-smudge filters

- Done: Added driver-selection guidance, a failing and repaired round trip,
  required clean refusal, a lossy textconv view and a union merge that violates
  the supplied singleton contract.
- Research: Reused the existing path attribute and semantic integration owners
  after the repository overlap search. Read Git's current gitattributes filter,
  textconv and merge driver passages and Pro Git's original attribute examples
  on 2026-12-01. Transferred the separation between config and path selection.
  Used repository-local toy commands in place of shared global configuration
  and avoided the book's branch-wide phrasing for a path-level driver. The
  previously read JavaScript holes/undefined example supplies the comparison
  of presentation and underlying state.
- Files touched: New G10-1.3 leaf, domain10 index and this active log.
- Links: Indexed the new leaf and linked attribute, diff presentation and
  semantic integration owners.
- Verification: Initial forced checkout-index call left the existing working
  file in place. Removed only the synthetic file in each checkout experiment
  and reran both Bash fences under Git 2.56.1/Bash 5.3.9. Observed the added
  footer, stable restaging after repair, and failed clean with unchanged staged
  bytes and retained working edits. The empty projection hid the changed detail.
  Union produced west and east without unmerged entries and failed the singleton
  check. The supplied east resolution passed and left the checkout clean.
  Link, numbered section and whitespace checks passed. No process-filter
  performance, custom merge program or hosted service was tested.
- Remaining: 55 revision2 units beginning G10-2.1, then every later original row.

#### G10-2.1 — Submodules gitlinks and pinned dependencies

- Done: Added exact pin/URL/checkout diagnosis, recursive onboarding and a
  component publication rehearsal using two nested pins.
- Research: Searched the entire README tree for gitlink and submodule ownership.
  Reused the detached HEAD, remote and existing worktree boundaries. Read the
  gitsubmodules description, git-submodule init/status/update passages, current
  file protocol policy and git-push recursion checks on 2026-12-01. Read Pro
  Git's original submodule publication example for the consumer-failure case.
  Its broad remote-check shorthand is bounded by the current push reference
  and a fresh checkout through the declared URL. Reused the JavaScript
  holes/undefined calibration for independent state observations.
- Files touched: New G10-2.1 leaf, domain10 index and this active log.
- Links: Opened section2 with the implemented entry and precise detached,
  remote and transport owners.
- Verification: Ran the entire fence with Git 2.56.1/Bash 5.3.9 on Linux. Mode
  160000 and exact first pin matched. Plain clone left pricing uninitialized,
  nonrecursive update still lacked tax and report failed, recursive update
  obtained both pins and printed Price:10 Tax:7. Detached HEAD matched the pin.
  Parent retained the old record until explicit selection and commit. New reader
  failed with upload-pack not our ref for the unpublished pricing commit.
  Publishing pricing made a fresh recursive clone obtain both IDs and print
  Price:12 Tax:7 with clean status. Navigation, required headings and whitespace
  passed. Push recursion options are documentation guidance. No hosted access
  checks or performance measurements ran.
- Remaining: 54 revision2 units beginning G10-2.2, then every later original row.

#### G10-2.2 — Change synchronize and remove submodules

- Done: Added URL synchronization, branch-following versus pin-based update,
  dirty protection, local deinit versus committed removal, and a resolved
  divergent gitlink backed by published component history.
- Research: Extended the section2 overlap map from G10-2.1. Read current
  git-submodule set-branch/set-url/sync/update options, git-rm submodule rules
  and ort gitlink behavior on 2026-12-01. The first targeted sync search did
  not match its wording. Used the current manual passage and actual command.
  Read Pro Git's original tracking and merge-stage walkthrough for its
  check-the-component-before-staging approach. Avoided treating its historical
  pull defaults or suggested raw index update as universal guidance.
  Reused JavaScript state and contract calibration.
- Files touched: New G10-2.2 leaf, domain10 index and this active log.
- Links: Added the implemented entry and precise pin, conflict and remote owners.
- Verification: Ran both fences with Git 2.56.1/Bash 5.3.9. Initial second
  fence failed because git merge has no --no-recurse-submodules option.
  Removed it and reran both fences. Old remote remained until sync, checkout
  retained the pin, --remote advanced to stable without staging, dirty deinit
  refused and preserved the edit. After copying the edit and restoring the
  fixture, deinit retained the pin, reinit restored contents, and git rm
  selected both tracking changes. Divergent parent stages matched all three
  captured component IDs. Component integration retained both parents and
  values, and publishing it enabled a fresh recursive parent clone to
  retrieve the chosen pin. Links, required sections and whitespace passed.
  No live remote, host behavior or timing was tested.
- Remaining: 53 revision2 units beginning G10-2.3, then every later original row.

#### G10-2.3 — Compare submodules subtrees vendoring and one repository

- Done: Added a composition decision table, three equal-content imports with
  different ancestry, a joint caller/component change and an upstream exercise.
- Research: Refined the section2 repository overlap search for vendor, subtree
  and monorepo. Existing submodule, archive and license owners remain linked.
  Tagged subtree documentation had temporary browse errors on targeted lookups.
  Read its actual v2.56.1 add/merge/split/pull passages from raw Git source and
  checked the local packaged helper. Read the abstract/introduction and study
  framing of Jaspan et al.'s ICSE-SEIP 2018 case study on 2026-12-01. Transferred
  visibility, coordination and stable-dependency questions without assuming
  its toolchain, scale or survey outcomes apply to Git generally. Reused the
  JavaScript equal-appearance/different-state calibration.
- Files touched: New G10-2.3 leaf, domain10 index and this active log.
- Links: Added the implemented entry and precise pin, lifecycle, licensing
  and archive routes.
- Verification: Complete fence passed with Git 2.56.1/Bash 5.3.9/GNU tar 1.35.
  Original commit was an ancestor only of the unsquashed import. All three
  component tree IDs matched. With source directory moved, fresh clones
  obtained output 12 and retained the notice with no nested .git file.
  One joint commit changed caller and format together and returned 13 with
  prior rate 12 retained. Links, required sections and whitespace passed.
  No upstream round-trip, host custody or scale benchmark was executed.
- Remaining: 52 revision2 units beginning G10-3.1, then every later original row.

#### G10-3.1 — Git LFS pointers content and retrieval

- Done: Added stored pointer, payload and filter identification, an executed
  missing-object diagnosis, and local push/fetch/checkout recovery with
  byte-for-byte assertions.
- Research: Searched README for existing LFS coverage and reused filter,
  transport and byte-evidence owners. Official releases superseded the proposal
  baseline with 3.8.1 on 2026-10-22. Read the tagged pointer spec, config and fetch
  references and bundled standalone file adapter manual. Read the GitHub scope
  and GitLab pattern-diagnosis passages on 2026-12-01. Transferred the observed
  pointer symptom and path diagnosis without treating it as the sole cause or
  adopting unrelated pruning commands. Used the JavaScript state comparison
  calibration. Integrated the 3.8.0 stdin ref feature in the tested workflow.
- Runtime: Downloaded the official Linux amd64 v3.8.1 archive from GitHub Releases.
  Its SHA-256 e72cf723a4a660438862282e8aecf3885fc8123e88bfcad534cf6b941a354b75
  matched the official release API asset digest. Extracted under
  /tmp/tutorial-lfs-runtime/git-lfs-3.8.1 and used its executable on PATH without
  running an installer or changing system configuration. Reported git-lfs/3.8.1,
  linux amd64, Go 1.27.3, source a662a6db.
- Files touched: New G10-3.1 leaf, domain10 index and this active log.
- Links: Opened the implemented section and linked filtering, transport and
  artifact owners with matching official references.
- Verification: Complete fence passed with Git 2.56.1, Git LFS 3.8.1 and Bash
  5.3.9. The staged pointer matched expected version/digest/size and working
  bytes remained unchanged. Git-only fetch/clone supplied the correct commit
  while LFS fetch returned explicit remote-missing-object failure. Local LFS
  push and stdin fetch supplied cache bytes without replacing the pointer.
  LFS checkout produced all 4096 original bytes while stored pointer and
  clean Git state remained intact. All links, required headings and whitespace
  passed. Local file adapter transfer ran, with hosted authentication, quotas,
  archive policy and timings outside the verified result.
- Remaining: 51 revision2 units beginning G10-3.2, then every later original row.

#### G10-3.2 — LFS migration locking and storage trade-offs

- Done: Added forward versus historical conversion and a local reproduction
  that retrieves both rewritten revisions. Added path-lock coordination and
  hosted storage/retention decisions.
- Research: Refined LFS overlap search and reused normalization, pointer
  retrieval and rewritten-publication owners. Read matching migrate manual
  analysis, ref selection, historical import, object-map and forward
  conversion passages. Read GitLab's original lock policy distinction,
  endpoint lock verification spec and the installed locksverify config.
  Read GitHub's published accounting example and remote retention notes on
  2026-12-01. Kept hosting claims scoped to those platforms and did not adopt
  destructive deletion as a generic mitigation. JavaScript isolated-contract
  calibration informs historical fresh-reader checks.
- Files touched: New G10-3.2 leaf, domain10 index and this active log.
- Links: Added the implemented entry and precise retrieval, path policy
  and rewrite owner links.
- Verification: Complete fence passed with Git 2.56.1, LFS 3.8.1 and Bash
  5.3.9. Forward commit retained the previous ID and full Git blob while
  current pointer validated. Selected rewrite migrated both commits, emitted
  both exact map rows, and produced strict pointers in both revisions.
  Fresh reader restored both payloads through the local file endpoint.
  Original source and prior bytes remained available. Links, required
  sections and whitespace passed. Hosted lock acquisition/enforcement,
  cost, pruning and migration of other refs remained outside execution.
- Remaining: 50 revision2 units beginning G10-4.1, then every later original row.

#### G10-4.1 — Repair a cross-platform repository onboarding failure

- Done: Added a checked onboarding contract, a three-layer failure fixture,
  a resolved fresh checkout, review criteria and an access variation.
- Research: Searched the repository for onboarding and fresh-checkout owners.
  Reused the current attributes, submodule and LFS sources verified in
  G10-1.1, G10-2.1 and G10-3.1. The exercise adds a combined acceptance check
  and retains each explanation in its owner. Reused the JavaScript test
  anatomy calibration for a failing input and exact expected result.
- Files touched: New G10-4.1 leaf, domain10 index and this active log.
- Links: Opened the assessment section with portable path, pin, retrieval
  and release evidence links.
- Verification: Ran the entire fence and reran after strengthening the
  configuration check from parsed first-line value to exact file bytes.
  Git 2.56.1, LFS 3.8.1 and Bash 5.3.9 demonstrated status 11 for CRLF,
  12 for old helper behavior and 13 for pointer bytes. Expected LFS remote
  missing error preceded supply from the original author, fetch and checkout.
  The affected commit was retained and repair staged only three expected
  paths. A fresh reader obtained the exact repaired parent, helper version,
  LF configuration and original asset, kept the same stored pointer and
  printed Report ready with clean status. Required headings, links and
  whitespace passed. Native Windows/macOS and hosted access were untested.
- Remaining: 49 revision2 units beginning G10-5.1, then every later original row.

#### G10-5.1 — Boundaries of repository composition

- Done: Added the domain ownership map, sparse/partial/shallow and history
  migration boundaries, package/runtime routes and a mixed onboarding handoff.
  All ten approved domain10 units now exist.
- Research: Read the domain index and checked repository overlap on
  composition and onboarding. Reused the verified domain10 owners and the
  planned later topics without introducing their procedures. Applied the
  JavaScript Fundamentals boundary exemplar to precise navigation and kept
  future study in prose.
- Files touched: New G10-5.1 leaf, domain10 and track indexes and this log.
- Links: Added the final boundary and current owner routes. Indexes now
  mark domain10 complete.
- Verification: Navigation, contiguous headings and whitespace passed.
  Matched all ten approved unit rows to actual files and index entries.
  Confirmed per-leaf history for the nine prior units and total 96 track
  leaves. Reviewed the handoff and changed component-behavior case against
  the established distinctions. This static task did not execute a hosted
  checkout, history migration or runtime test.
- Remaining: 48 revision2 units beginning G11-1.1 and ending G15-4.1.

#### G11-1.1 — Script Git with stable output and explicit revisions

- Done: Opened automation with stable output selection, a NUL status reader,
  literal argument handling, pinned revision input and status-aware decisions.
- Research: Searched README for porcelain, NUL and revision parsing ownership.
  Read the complete Bash prerequisite again. Read current git-status v1/v2
  and rename layout, git-diff exit rules and rev-parse verification example
  on 2026-12-01. Read BashFAQ/001's original read/IFS discussion and used it
  for field preservation, with Git's documented grammar controlling record
  layout. Reused the JavaScript state and explicit contract calibration.
- Files touched: New G11-1.1 leaf, domain11 and track indexes and this log.
- Links: Opened the domain and linked shell, pathspec, verification and
  expected-update owners.
- Verification: Entire Bash fence passed on Git 2.56.1/Bash 5.3.9. Counted
  four records, recovered the exact rename source/destination containing
  space and newline and staged a literal leading-hyphen bracket path.
  Verified the committed tracked file did not include its working edit,
  the saved ID retained old bytes after HEAD moved, an option-shaped
  revision failed and quiet comparisons returned 0 and 1. Required
  sections, links and whitespace passed. No timing or hosted runs.
- Remaining: 47 revision2 units beginning G11-1.2 and ending G15-4.1.

#### G11-1.2 — Hooks configuration invocation and enforcement limits

- Done: Added hook event and installation choices, effective configured and
  directory hooks, real staged-policy rejection, serial native execution and
  limits of local enforcement.
- Research: Searched README for hook owners. Read current git-hook event,
  scope, job and configuration docs and githooks pre-commit, commit-msg and
  pre-push passages. Read the original GitHub engineering 2.54 hook release
  explanation for motivation and migration details. The current docs' serial
  wording was broader than the directly observed Git 2.56.1 CLI behavior.
  Read the tagged hook.c, builtin/hook.c and commit.c job-resolution and
  native force-serial code to distinguish the two invocations. Reused the
  JavaScript observer and contract calibration. Checked on 2026-12-01.
- Files touched: New G11-1.2 leaf, domain11 index and active LOG.
- Links: Added the leaf entry and config, staged content and shared gate
  owners plus current primary sources.
- Verification: First assertion assumed the directory hook's name appeared
  in hook list. Corrected it using the actual hook-from-hookdir line.
  Direct --jobs 3 emitted explicit parallel-override warnings. Removed that
  request and used a serial diagnostic, then checked actual commit invocation
  with native event jobs set to three. Final full fence passed on Git 2.56.1
  and Bash 5.3.9. Observed global/local/directory registration and ordered
  traces. Real invalid commit was rejected with unchanged HEAD and staged
  Draft/working Ready preserved. Corrected commit recorded Ready and note.
  Links, numbered sections and whitespace passed. No hosted gate or timing
  was tested.
- Remaining: 46 revision2 units beginning G11-1.3 and ending G15-4.1.

#### G11-1.3 — Aliases templates and reproducible repository checks

- Done: Added Git versus shell alias choices, commit editor templates and a
  direct or aliased check that runs the selected two-file report.
- Research: Searched README for alias, templates and write-tree. Reused the
  metadata, config and selection owners. Read current alias execution
  context, commit.template behavior and write-tree semantics on 2026-12-01.
  Pro Git's original alias examples support the short-name distinction.
  Kept commands local and used the JavaScript test-anatomy fixture style to
  exercise different selected and working inputs.
- Files touched: New G11-1.3 leaf, domain11 index and active LOG.
- Links: Added the implemented entry and precise hooks, selection,
  message and filter owners with primary references.
- Verification: Entire Bash fence passed with Git 2.56.1/Bash 5.3.9.
  Working report returned Hours:09:00 while the selected tree returned
  Hours:10:00 and failed. Restaging the intended setting passed from a
  subdirectory and by direct script, with exact tree ID. The editor saw both
  template lines, the new commit matched the checked tree and expected parent,
  and the private draft remained untracked. Navigation, required headings
  and whitespace passed. No hosted check or large-project timing ran.
- Remaining: 45 revision2 units beginning G11-2.1 and ending G15-4.1.

#### G11-2.1 — Workflows events jobs steps and runners

- Done: Added a complete read-scoped push workflow, runner/step and
  expression boundaries, and a tested distinction between checked-out
  revision and report behavior.
- Research: Searched README for hosted execution/YAML owners and reused
  queue, required-check and delivery concepts. Read current GitHub workflow
  concepts, push event, context and Ubuntu runner passages on 2026-12-01.
  The action publisher's v7.0.1 usage and action.yml establish pinned
  checkout behavior and credential inputs. Public git ls-remote confirmed
  v7.0.1 resolves to 3d3c42e5aac5ba805825da76410c181273ba90b1. Rejected
  older cheat sheet checkout tags, and kept the JavaScript explicit-contract
  calibration for the actual report check.
- Runtime: Downloaded actionlint 1.7.12 Linux amd64 from its official release
  and matched SHA-256 8aca8db96f1b94770f1b0d72b6dddcb1ebb8123cb3712530b08cc387b349a3d8.
  The first version invocation used one extra directory component and
  failed. Correct path /tmp/tutorial-actionlint/actionlint reports 1.7.12.
- Files touched: New G11-2.1 leaf, domain11 index and active LOG.
- Links: Opened Actions execution with an actual leaf and precise
  revision, local hook, delivery and shared status owners.
- Verification: Extracted the exact YAML and passed actionlint. Parsed
  with PyYAML 6.0.3 BaseLoader, checked push branch and source pin, and
  executed exact run steps in a temporary Git 2.56.1 repo using Bash
  5.3.9 with pipefail. Mismatching expected HEAD returned 1. Matching
  bad report failed behavior with Wrong report. Correct revision and
  correct report both passed. Links, required headings and whitespace
  passed. The checkout action, GitHub scheduler, expression evaluation,
  permissions and hosted runner were not executed.
- Remaining: 44 revision2 units beginning G11-2.2 and ending G15-4.1.

#### G11-2.2 — Pull-request push and merge-group checks

- Done: Added a single integration check covering three event revisions,
  with a diagnostic exercise for missing, skipped and wrongly scoped results.
- Research: Searched the Git track for required checks and merge queues and
  reused the G08 owners. Read the current GitHub event, job condition and
  required-check troubleshooting references on 2026-12-01. Carried forward
  the first-hand GitHub Engineering queue account for combined candidates.
  Used the JavaScript test-anatomy pattern of varying revision selection
  independently of behavior.
- Files touched: New G11-2.2 leaf, domain11 index and active LOG.
- Links: Added the implemented entry and precise workflow, merge queue,
  required-check and semantic-integration owners.
- Verification: Extracted the exact workflow and both diagnostic variants.
  All three passed actionlint 1.7.12. Ran the exact script with Bash 5.3.9
  and isolated Git 2.56.1 state. Push and simulated PR merge passed, the
  correct group commit with Wait returned 1 and the wrong good checkout
  returned 2. Navigation, numbered sections and whitespace passed.
  Hosted event delivery, check state and branch enforcement were not run.
- Remaining: 43 revision2 units beginning G11-2.3 and ending G15-4.1.

#### G11-2.3 — Matrices dependencies concurrency and reusable workflows

- Done: Added a three-profile reusable check, an explicit required summary
  and a PR-specific supersession policy that leaves merge groups independent.
- Research: Searched the track for workflow overlap and reused G08 check
  ownership and G11 event context. Read the current matrix, needs, expression
  and reusable-workflow references on 2026-12-01. Read GitHub's 2026 queue
  capacity and self-repository releases. Read GitHub Engineering's first-hand
  centralized CI account for the runner-policy rationale, using current
  syntax and checkout pin in place of its historical example.
- Files touched: New G11-2.3 leaf, domain11 index and active LOG.
- Links: Added the implemented entry and precise runner, event and
  enforcement owners with primary current references.
- Verification: Extracted the two exact YAML files into a temporary Git
  repository. actionlint 1.7.12 passed the caller and callee together.
  Exact Bash 5.3.9 blocks passed all three Ready profiles, failed detail
  Draft with status 1 and rejected unsupported input with status 2. The
  summary accepted success and rejected failure, skipped and cancelled.
  Navigation, required headings and whitespace passed. Hosted matrix
  scheduling, result aggregation and cancellation were not executed.
- Remaining: 42 revision2 units beginning G11-3.1 and ending G15-4.1.

#### G11-3.1 — Checkout depth caches artifacts and retention

- Done: Added a same-commit shallow-history failure and recovery, a
  cache/artifact/release storage decision and a two-job version handoff.
- Research: Searched the track for shallow and release-version owners.
  Read clone/fetch depth, tag and checkout inputs, current cache
  matching/access/eviction and artifact storage on 2026-12-01. Read
  GitHub Engineering's own CI bootstrap case as bounded performance
  evidence. Verified release refs for upload v7.0.2 and download v8.0.2
  with public git ls-remote and read their tagged inputs. The general
  artifact tutorial describes a warning on digest mismatch, while the
  pinned download action offers explicit error enforcement.
- Files touched: New G11-3.1 leaf, domain11 index and active LOG.
- Links: Opened the implemented data/trust section with precise checkout,
  remote, tag description and published asset owners.
- Verification: Whole local Bash lab passed on Git 2.56.1/Bash 5.3.9.
  Depth one and tag-only both failed describe. The same HEAD produced
  v1.2.0-2-g<id> after a deepen of two. Exact workflow passed actionlint
  1.7.12. Ran both exact steps against the local fixture and a file copy.
  Correct revision passed, different revision returned 1. Navigation,
  required headings and whitespace passed. Hosted artifact transfers,
  digest enforcement, caches and expiry were not executed.
- Remaining: 41 revision2 units beginning G11-3.2 and ending G15-4.1.

#### G11-3.2 — Tokens secrets permissions and untrusted contributions

- Done: Added scoped job credentials, trust review by event and input
  owner, a no-checkout metadata workflow and dependency pinning guidance.
- Research: Searched the track for collaborator access and existing fork
  and event owners. Read current job-token and secure-use guidance, the
  v7 checkout release, GitHub's dated event-policy rollout and the 2026
  lockfile release and reference. GitHub Engineering's own supply-chain
  write-up supports the protective boundary. Adapted the publisher's
  environment-variable example to a fixed, testable title format.
- Files touched: New G11-3.2 leaf, domain11 index and active LOG.
- Links: Added the implemented entry and precise access, event,
  artifact and current security references.
- Verification: Navigation, required headings and whitespace passed.
  Exact YAML passed actionlint 1.7.12. Confirmed explicit empty
  permissions, one step with no external action, and no title expression
  in shell source. Exact Bash 5.3.9 accepted Docs and Fix. Missing
  subject, disallowed punctuation, excess length, two lines and empty
  value each returned 1. No service access, credentials, actual fork
  event or permission enforcement was exercised.
- Remaining: 40 revision2 units beginning G11-3.3 and ending G15-4.1.

#### G11-3.3 — Runners environments and release automation boundaries

- Done: Added runner access and lifetime choices, reusable-workflow
  permission and environment behavior, an approval handoff rehearsal
  and a short-lived workload identity explanation.
- Research: Searched the track for runner, environment and identity owners
  and reused release evidence and delivery vocabulary. Read GitHub's
  runner guidance and first-hand runner comparison, environment settings,
  reusable call contract and OIDC overview and workflow claims on
  2026-12-01. Read GitHub Engineering's short-lived signing identity
  example as a concrete scoped provider exchange.
- Files touched: New G11-3.3 leaf, domain11 index and active LOG.
- Links: Added the implemented entry and focused artifact, job trust,
  deployment vocabulary and release publication owners.
- Verification: Exact YAML passed actionlint 1.7.12. Ran both Bash
  5.3.9 blocks in isolated Git 2.56.1 repositories. Captured the actual
  job output fields and fed them to a separate checkout. It passed
  unchanged, rejected modified package bytes at the same HEAD with
  status 2 and rejected a different HEAD with status 1. Navigation,
  required headings and whitespace passed. Hosted approval, runner
  controls, OIDC exchange and publication were not executed.
- Remaining: 39 revision2 units beginning G11-4.1 and ending G15-4.1.

#### G11-4.1 — GitHub API pagination rate limits and webhooks

- Done: Added a bounded anonymous release inventory, error classification
  and a raw-body signature verification fixture with delivery guidance.
- Research: Searched the track for existing CLI, polling and API owners.
  Read the current API version, pagination, rate-limit and integration
  practices plus the CLI manual and official webhook validation,
  delivery and redelivery examples on 2026-12-01. Used the explicit
  completion and error fixture style from the JavaScript benchmark.
- Files touched: New G11-4.1 leaf, domain11 index and active LOG.
- Links: Opened the implemented hosted integration section with the
  precise CLI, event and API contract owners.
- Verification: Both exact blocks passed in Python 3.14.4. The live
  anonymous GET inventory followed two pages (30 plus 8, 38 unique IDs).
  Mocked a 429 with headers and observed immediate stop after one attempt.
  A five-page continuation exhausted the cap without claiming completion.
  OpenSSL independently produced the synthetic fixture digest. Exact
  webhook code accepted it and rejected changed bytes, missing signature
  and wrong event. GitHub CLI 2.106.0 help confirmed GET/paginate/slurp.
  No authenticated call or hosted webhook was used. Navigation, required
  headings and whitespace passed.
- Remaining: 38 revision2 units beginning G11-5.1 and ending G15-4.1.

#### G11-5.1 — Build and review a repository change gate

- Done: Added a schedule gate with actual committed rejection and recovery,
  a PR/merge-group workflow and an assessment of an unsafe privilege design.
- Research: Searched approval and admission owners and reused G08 check
  producer policy and G11 trust/event boundaries. Read the current hosted
  required-check, merge-group and secure use guidance on 2026-12-01.
  The JavaScript behavior-fixture calibration motivates an invalid value
  that still has good syntax.
- Files touched: New G11-5.1 leaf, domain11 index and active LOG.
- Links: Opened the implemented assessment and exact status, event,
  branch policy and trust owners.
- Verification: Whole Git 2.56.1/Bash 5.3.9 lab passed. Baseline and
  corrected inputs passed, swapped times returned 4, invalid minutes
  returned 3 and mismatched SHA returned 2. Final worktree was clean.
  Exact YAML passed actionlint 1.7.12. Ran the exact runner command
  on detached good and reversed commits and observed statuses 0 and 4.
  Navigation, required headings and whitespace passed. Hosted branch
  rules, fork runs and merge-queue enforcement were not exercised.
- Remaining: 37 revision2 units beginning G11-6.1 and ending G15-4.1.

#### G11-6.1 — Boundaries of repository automation

- Done: Added a handoff exercise with local, PR, queue, artifact,
  publication and deployment evidence. Completed domain 11.
- Research: Searched the implemented domain and its branch, release
  and delivery owners. Rechecked hooks, required checks, artifact
  lifecycle and releases in primary documentation on 2026-12-01.
  The constructed handoff uses the prior domain boundary and
  JavaScript benchmark's targeted cross-links.
- Files touched: New G11-6.1 leaf, domain11 and track indexes and active LOG.
- Links: Added the implemented boundary entry and precise Git, hosted
  governance, release and delivery owners. Removed domain11 in-progress
  status after coverage verification.
- Verification: Ran the navigation and required-headings validator
  and git diff --check. The first coverage assertion used an incorrect count of 11.
  Corrected it to the approved 12 and confirmed all 12 leaves and entries. Extracted all eight workflows to one temporary repo and
  actionlint 1.7.12 passed. No new executable lab in this synthesis.
  Its queue and release handoff is constructed. Prior local
  workflow and read-only service evidence remains in each entry.
- Remaining: 36 revision2 units beginning G12-1.1 and ending G15-4.1.

#### G12-1.1 — Blobs trees commits and annotated-tag objects

- Done: Opened Git internals with all four object types, a reproducible
  plumbing-built graph and distinct evidence for snapshot, ancestry and tag.
- Research: Searched the track for existing object orientation, filters,
  tags and automation identity. Read the current Git data model, hashing,
  inspection, tree/commit creation and tag validation references on
  2026-12-01. Used Pro Git's original construction as a teaching
  comparison, executing fresh objects with fixed metadata and
  independent header hashing rather than using its displayed IDs.
- Files touched: New G12-1.1 leaf, domain12 and track indexes and active LOG.
- Links: Opened the implemented domain with precise snapshot,
  normalization, tag and revision owners. Restored the track table's
  explicit complete marker for the just-completed domain11.
- Verification: Full fixture passed on Git 2.56.1/Bash 5.3.9. Raw
  payload and typed-object digests differed and the typed digest matched
  Git's ID. Two named entries reused one blob. Name and mode changed the
  tree, and parent and message changed commit IDs with the same tree.
  Duplicate complete construction yielded the same ID. Verified the
  tag object and peeled commit and the initially absent then explicit
  refs. Navigation, required headings and whitespace passed.
- Remaining: 35 revision2 units beginning G12-1.2 and ending G15-4.1.

#### G12-1.2 — Loose objects packs deltas and reachability

- Done: Added a real pack inventory and exact reconstruction of full
  and deltified blob contents, with an unnamed object as a distinct
  availability and reachability example.
- Research: Searched the track for logical objects, history walks
  and recovery roots. Read pack format, verify-pack, repack and
  fsck options on 2026-12-01. Read Pro Git's original pack example
  and Taylor Blau's implementation account. Checked storage direction
  in this fixture instead of making it a history rule.
- Files touched: New G12-1.2 leaf, domain12 index and active LOG.
- Links: Added the implemented entry and focused object, history,
  recovery and authoritative storage references.
- Verification: Full Bash 5.3.9/Git 2.56.1 lab passed. Seven initial
  loose objects became six packed and one loose. verify-pack gave
  one depth-one blob delta and its base. Both blobs matched their
  original bytes, HEAD was unchanged, and fsck reported the readable
  loose blob unreachable with reflogs excluded. Navigation,
  required headings and whitespace passed.
- Remaining: 34 revision2 units beginning G12-1.3 and ending G15-4.1.

#### G12-1.3 — Object formats and interoperability

- Done: Added portable object ID use, exact SHA-1/SHA-256 payload
  comparison, local same-format exchange and mixed-format rejection,
  and a read-only GitHub.com format inspection.
- Research: Searched the track for explicit IDs and transport owners.
  Read init, rev-parse, hash transition design and protocol capability
  references on 2026-12-01. The implementation and development design
  expose different scopes. Evaluated the current practitioner report
  and GitHub community diagnosis, validating its compatibility
  observation locally and checking the public repository through
  the official metadata endpoint and an actual packet trace.
- Files touched: New G12-1.3 leaf, domain12 index and active LOG.
- Links: Added the implemented entry and focused object, revision,
  authentication/transport and protocol owners.
- Verification: Both published Bash 5.3.9 blocks passed with Git 2.56.1.
  IDs were 40 and 64 hex characters with byte-identical blobs. SHA-256
  push and a new clone preserved format, ID and file. Mixed fetch and
  push failed with explicit algorithm messages and unchanged refs.
  Anonymous public git/git metadata and protocol v2 both reported
  SHA-1. No hosted write was attempted. Navigation, required headings
  and whitespace passed.
- Remaining: 33 revision2 units beginning G12-2.1 and ending G15-4.1.

#### G12-2.1 — Reference namespaces symbolic refs and transactions

- Done: Added exact reference inspection, Git 2.56 ref operations and
  a two-writer freshness case with a mixed direct/symbolic transaction.
- Research: Searched the track for branch, object and remote lease owners.
  Read the current refs, symbolic-ref and update-ref interfaces, Git's
  data model and Git 2.56 release walkthrough on 2026-12-01. Pro Git's
  original reference explanation establishes the relationship. Used
  supported APIs throughout the example.
- Files touched: New G12-2.1 leaf, domain12 index and active LOG.
- Links: Opened implemented ref/checkout section and linked the exact
  object, branch and remote lease owners.
- Verification: First full run reproduced stale rejection, then exposed
  duplicate updates through the symbolic ref because no-deref was
  omitted. Added option no-deref before symref-update and reran the
  full fence on Git 2.56.1/Bash 5.3.9. Verified missing status 2,
  unchanged preview after failed prepare, explicit direct and
  symbolic changes after successful commit, strict ref verification
  and current create/update/rename/delete commands. Navigation,
  required headings and whitespace passed.
- Remaining: 32 revision2 units beginning G12-2.2 and ending G15-4.1.

#### G12-2.2 — Ref storage files packed refs and reftable

- Done: Added a backend comparison, actual packing and reftable
  migration, worktree refusal and a plan for concurrent-writer control.
- Research: Searched the track for worktree and object-pack owners.
  Read repository layout, reftable format, current migration,
  compaction and backend tools on 2026-12-01. Read the migration
  introduction and Git 2.56 implementation changes. No first-hand
  performance result was extrapolated to this fixture.
- Files touched: New G12-2.2 leaf, domain12 index and active LOG.
- Links: Added the implemented entry and focused transaction, packing,
  object storage and linked-worktree owners.
- Verification: Full fixture passed on Git 2.56.1/Bash 5.3.9. A ref
  remained readable after its loose file was packed. Migration refused
  with a linked worktree, and dry run left the active files backend.
  Actual migration to reftable passed strict ref verification, with
  identical ref/symref inventory, main reflog, HEAD and tree and a
  clean worktree. Navigation, required headings and whitespace passed.
- Remaining: 31 revision2 units beginning G12-2.3 and ending G15-4.1.

#### G12-2.3 — Index stages stat data and linked-worktree layout

- Done: Added a linked-worktree state and index inspection with an
  actual stat-only refresh, content conflict and resolved merge.
- Research: Searched the track for worktree and conflict owner
  examples. Read the current index format, ls-files and worktree
  layout rules on 2026-12-01, and Julia Evans's original local
  index walkthrough. Used the walkthrough's observable questions
  with supported path queries so the explanation works across layouts.
- Files touched: New G12-2.3 leaf, domain12 index and active LOG.
- Links: Added the implemented entry and focused staging, conflict,
  worktree and ref-storage owners.
- Verification: Full fixture passed on Git 2.56.1/Bash 5.3.9.
  Refresh changed debug stat data with identical stage records.
  Linked .git was a file, private index paths differed and common
  object paths matched. Only the linked worktree had MERGE_HEAD.
  Exact stage IDs matched Base, Integration and Main and resolved to
  one stage-zero entry. Verified merge parents, shared final bytes
  and untouched primary staged notes. Navigation, required headings
  and whitespace passed.
- Remaining: 30 revision2 units beginning G12-3.1 and ending G15-4.1.

#### G12-3.1 — Fetch and push negotiation over Git protocols

- Done: Added a local writer, bare receiver and reader with distinct
  fetch v2 and receive-pack packet evidence and a binary fetch capture.
- Research: Searched the track for local tracking-ref, transport and
  push owners. Read current Git v2, pack protocol, capability and
  trace references on 2026-12-01. Read the protocol author's original
  deployment account for reference-discovery rationale without
  transferring its performance numbers to this workload.
- Files touched: New G12-3.1 leaf, domain12 index and active LOG.
- Links: Opened implemented object exchange section. The navigation
  check caught an incorrect fetch-owner filename, corrected to its
  actual path. Linked transport, push and pack owners.
- Verification: Full fixture passed on Git 2.56.1/Bash 5.3.9.
  Push trace contained old advertisement, old/new/ref, unpack ok and
  per-ref ok. Fetch had ls-refs, fetch, want of the new ID, have of
  the common baseline and actual PACK bytes. Server and tracking ref
  reached the candidate, reader HEAD and working file retained the
  baseline, and the fetched blob was readable. Navigation, required
  headings and whitespace passed.
- Remaining: 29 revision2 units beginning G12-3.2 and ending G15-4.1.

#### G12-3.2 — Shallow boundaries and promisor objects

- Done: Added a same-tip comparison of a shallow reader and a
  blobless partial reader, capability evidence and distinct recovery.
- Research: Searched the track for shallow CI, pack and protocol
  owners. Read current partial clone design, Git glossary, clone
  and protocol filter reference on 2026-12-01. Read Derrick
  Stolee's first-hand clone comparison for which operations
  need history versus content. Kept scale benchmarking for 13.
- Files touched: New G12-3.2 leaf, domain12 index and active LOG.
- Links: Added the implemented entry and precise history-depth,
  pack and negotiation owners.
- Verification: Full fixture passed on Git 2.56.1/Bash 5.3.9.
  Depth one showed a stored parent but one walk result and missing
  old commit. Server advertised filter, client requested blob:none,
  and partial reader immediately walked all three commits. The old
  blob was reported missing and unreadable without lazy fetch.
  Ordinary read requested its exact ID and returned First edition,
  then local-only lookup passed. Unshallowing restored the three
  commits at the same tip. Navigation, headings and whitespace passed.
- Remaining: 28 revision2 units beginning G12-4.1 and ending G15-4.1.

#### G12-4.1 — Construct and explain a commit without porcelain

- Done: Added a two-snapshot plumbing assessment using alternate
  indexes, shared nested objects, an explicit commit parent and ref
  publication after readback checks.
- Research: Searched the implemented domain for raw construction
  and index owners. Read current alternate index, update-index,
  read-tree and write-tree contracts on 2026-12-01. The Pro Git
  plumbing sequence and Julia Evans's observable-data approach
  carry forward. The new fixture adds shared subtrees and a
  separate index boundary.
- Files touched: New G12-4.1 leaf, domain12 index and active LOG.
- Links: Opened implemented assessment with focused object,
  index, ref and staged automation owners.
- Verification: Whole fixture passed on Git 2.56.1/Bash 5.3.9.
  Both first tree paths shared a blob and subtree ID. Docs kept
  its subtree while public and root changed. Exact diff path,
  parent and both file readbacks matched. Ref creation made the
  commit reachable, strict fsck passed and the ordinary index
  and worktree remained unpopulated. Navigation, required headings
  and whitespace passed.
- Remaining: 27 revision2 units beginning G12-5.1 and ending G15-4.1.

#### G12-5.1 — Boundaries of Git internals

- Done: Added a constructed diagnosis of missing ref file, shallow
  traversal and deferred content, with clear handoff to user workflows,
  scale and recovery. Completed domain 12.
- Research: Searched the implemented domain and earlier workflow
  owners for overlap. Reused the current data model and layout sources,
  checked this session, and the benchmark's focused ownership style.
- Files touched: New G12-5.1 leaf, domain12 and track indexes and active LOG.
- Links: Added all mechanism routes and precise workflow, assessment
  and automation cross-links. Marked domain12 complete in the track.
- Verification: Confirmed 10 lesson files and index entries. Reran
  all ten Bash fences across nine executable leaves with Git 2.56.1
  and Bash 5.3.9, including the read-only public format query.
  Navigation, required headings and whitespace passed. The new
  boundary case is constructed and contains no executable blocks.
- Remaining: 26 revision2 units beginning G13-1.1 and ending G15-4.1.

#### G13-1.1 — Measure repository shape and command cost

- Done: Opened repository scale with a repeatable status workload,
  object/path size observations, separate Trace2 evidence and a
  diagnosis map for filesystem, graph, transfer and server work.
- Research: Searched the track for mechanism and performance owners.
  Read Git's Trace2 region fields and GitHub's original Trace2 and
  status instrumentation accounts on 2026-12-01. Read JavaScript
  Performance 3.2 and carried over the declared conditions, retained
  results and sample spread without using its runtime-specific claims.
- Files touched: New G13-1.1 leaf, domain13 and track indexes and active LOG.
- Links: Opened the implemented domain with precise index, negotiation,
  pack and JavaScript benchmark owners.
- Verification: Full fixture passed on Git 2.56.1, Bash 5.3.9,
  Python 3.14.4, Linux x86_64/tmpfs. Confirmed one commit, 600 tracked
  files, 603 loose objects and 8,000 exact status lines across runs.
  Measured 11 ms first and 10–11 ms repeat with 10 ms median.
  Trace2 showed ~6.5 ms untracked, ~1.2 ms print, ~0.8 ms index
  refresh. Setup had touched files. No forced cold cache or
  server measurements. Navigation, required headings and whitespace passed.
- Remaining: 25 revision2 units beginning G13-1.2 and ending G15-4.1.

#### G13-1.2 — Read cloning and indexing case studies critically

- Done: Added a method comparison for historical clone and
  commit-graph studies and an equivalent-result timing exercise.
- Research: Searched the track for mechanism and measurement owners.
  Read the original clone study methods, follow-up metrics and
  background maintenance effects, and Derrick Stolee's 2022
  commit-history comparison. Confirmed current graph flags and
  fast-import record semantics on 2026-12-01. Carried over the
  JavaScript benchmark's repeated-result and condition checks.
- Files touched: New G13-1.2 leaf, domain13 index and active LOG.
- Links: Added the implemented entry and focused clone, measurement
  and history selection owners.
- Verification: Full fixture passed on Git 2.56.1, Bash 5.3.9,
  Python 3.14.4, Linux x86_64/tmpfs. Imported 3,000 commits and
  verified the 181,112-byte graph. All ten alternating comparisons
  produced 3,000 identical ordered IDs. Observed 11–12 ms without
  the graph, 3 ms with it and 14 ms for graph creation. No cold
  cache or hosted load test. Navigation, headings and whitespace passed.
- Remaining: 24 revision2 units beginning G13-2.1 and ending G15-4.1.

#### G13-2.1 — Sparse checkout cone mode and sparse index

- Done: Added a cone and index comparison, preserved an excluded
  local edit, reapplied sparsity and previewed recent cleanup behavior.
- Research: Searched worktree, index, clone and cleanup owners.
  Read the current set, check-rules, clean and reapply contracts on
  2026-12-01. Read Derrick Stolee's original implementation account
  for sparse directory entries and command-specific expansion. Used
  current set syntax rather than its historical init example.
- Files touched: New G13-2.1 leaf, domain13 index and active LOG.
- Links: Opened the implemented reduction section and precise index,
  clone mechanism and cleanup owners.
- Verification: Full fixture passed on Git 2.56.1/Bash 5.3.9.
  Verified included ancestor files, excluded sibling and exact
  committed bytes. Ordinary listing expanded paths, sparse listing
  retained directory entries. Narrowing kept the edit and reported
  expansion. Restoring only the synthetic edit and reapplying worked.
  Full-index compatibility left the cone intact. Clean dry run
  reported archived/output.txt and preserved it. Navigation,
  required headings and whitespace passed.
- Remaining: 23 revision2 units beginning G13-2.2 and ending G15-4.1.

#### G13-2.2 — Partial shallow and full clone trade-offs

- Done: Added a same-source full/shallow/blobless cost comparison,
  isolated unavailability and hydration test and developer/CI choices.
- Research: Searched the track for shallow, promisor and previously
  measured clone owners. Read current clone/filter flags and Derrick
  Stolee's clone operation boundaries on 2026-12-01. Carried over the
  original cloning study's separation of clone and later cost.
- Files touched: New G13-2.2 leaf, domain13 index and active LOG.
- Links: Added the implemented entry and focused sparse, shallow
  versioning, protocol and measurement owners.
- Verification: Whole fixture passed on Git 2.56.1, Bash 5.3.9,
  Python 3.14.4, Linux x86_64/tmpfs. All three materialized exact
  tip text. Full/partial walked five commits, shallow one. Full
  read 256 KiB old bytes without lazy fetch. Partial failed with
  unavailable origin, then read the exact bytes online and locally.
  Recorded actual clone/checkout/later-fetch pack bytes for all three
  and verified tracking ref changed while HEAD stayed at the tip.
  No hosted server load or cold timing claimed. Navigation, headings
  and whitespace passed.
- Remaining: 22 revision2 units beginning G13-2.3 and ending G15-4.1.

#### G13-2.3 — Filesystem monitor untracked cache and index tuning

- Done: Added a focused index-tuning comparison, equivalent-result
  status timing, cache invalidation and built-in monitor diagnostics.
- Research: Searched the track for stat, sparse and Trace2 owners.
  Read current daemon, index and config documentation and the
  original Linux inotify implementation on 2026-12-01. The config
  platform summary lags the newer daemon Linux documentation and
  observed implementation. Read GitHub's original monitor workload
  and directory timestamp invalidation discussion.
- Files touched: New G13-2.3 leaf, domain13 index and active LOG.
- Links: Added the implemented entry and focused sparse index,
  Trace2 and stat owners.
- Verification: Whole fixture passed on Git 2.56.1, Bash 5.3.9,
  Python 3.14.4, Linux x86_64/tmpfs. Cache mtime test passed.
  Ten measured status outputs matched. Both medians were 5 ms.
  Cached status after rename, creation and tracked edit exactly
  matched a fresh scan. Daemon start terminated on this host.
  Independent foreground run reported inotify watch limit reached.
  No system limit changed and no successful monitor timing or
  correctness claimed. Navigation, headings and whitespace passed.
- Remaining: 21 revision2 units beginning G13-3.1 and ending G15-4.1.

#### G13-3.1 — Commit graphs Bloom filters bitmaps and multi-pack indexes

- Done: Added auxiliary structure selection, a path-filter trace and
  verified multi-pack reachability, including current incremental
  MIDX capability and compatibility scope.
- Research: Searched the track for object, history and timing owners.
  Read Git's graph, changed-path, bitmap and MIDX interfaces and
  Taylor Blau's first-hand multi-pack design on 2026-12-01.
  Checked current incremental MIDX/bitmap and compact support.
- Files touched: New G13-3.1 leaf, domain13 index and active LOG.
- Links: Opened implemented maintenance section with focused pack,
  path history and measurement owners.
- Verification: Full fixture passed on Git 2.56.1/Bash 5.3.9.
  Verified three packs, changed-path graph and identical five path
  history IDs. Initial path pair showed 25 false positives. Changed
  the unrelated pathname and confirmed 25 definite exclusions and
  five possible matches without changing history equivalence.
  Verified the MIDX, tested the bitmap located through it and
  compared 95 sorted reachable IDs. Navigation, required headings
  and whitespace passed. No throughput benchmark.
- Remaining: 20 revision2 units beginning G13-3.2 and ending G15-4.1.

#### G13-3.2 — Scheduled maintenance garbage collection and pruning

- Done: Added manual/scheduled task selection, a loose prune preview,
  tested maintenance and cruft repacking, and preservation guidance.
- Research: Searched the track for reachability, graph and recovery
  owners. Read current maintenance, GC, prune and cruft options on
  2026-12-01. Read Taylor Blau's geometric-default release and
  original multi-pack maintenance account for why storage can be
  rewritten incrementally. Kept scheduler use documentation-only.
- Files touched: New G13-3.2 leaf, domain13 index and active LOG.
- Links: Added the implemented entry and focused graph, pack and
  recovery owners.
- Verification: Full fixture passed on Git 2.56.1/Bash 5.3.9.
  Recovered draft through a reflog observation and rooted it with
  a ref. Dry run listed the unused blob, which remained readable.
  Explicit commit-graph maintenance produced a verified graph chain.
  Cruft repack produced two packs and one mtime sidecar, preserved
  both exact contents and unchanged refs, and passed strict fsck.
  No schedule or destructive prune was executed. Navigation,
  required headings and whitespace passed.
- Remaining: 19 revision2 units beginning G13-4.1 and ending G15-4.1.

#### G13-4.1 — Optimize a slow repository with a reproducible report

- Done: Added a single-setting sparse-index assessment with the
  same cone, edit, source and status contract, and reproduction and
  reporting criteria for initial, repeat and later fetch observations.
- Research: Searched the implemented scale domain for causal
  measurement and compatibility owners. Rechecked sparse-checkout
  and Trace2 and read the first-hand sparse-index comparison.
  Used the JavaScript measurement benchmark for retained outputs
  and visible spread, with cache state stated explicitly.
- Files touched: New G13-4.1 leaf, domain13 index and active LOG.
- Links: Opened implemented assessment with focused status,
  sparse selection and clone cost owners.
- Verification: Full fixture passed on Git 2.56.1, Bash 5.3.9,
  Python 3.14.4, Linux x86_64/tmpfs. Confirmed 4,020 tracked files,
  same cone and exact status. Full versus sparse index was
  387,493 versus 2,175 bytes, with 5 versus 2 ms first and
  5–6 versus 2–3 ms repeats. Captured both Trace2 regions.
  Each later fetch transferred 469 pack bytes, updated the same
  tracking ref and preserved HEAD and the edit. No controlled
  cold-filesystem or hosted network measurement. Navigation,
  required headings and whitespace passed.
- Remaining: 18 revision2 units beginning G13-5.1 and ending G15-4.1.

#### G13-5.1 — Boundaries of repository performance

- Done: Added a constructed triage separating Git timing,
  binary custody, runtime and integrity evidence. Completed domain 13.
- Research: Searched the implemented domain and earlier LFS,
  release and workflow owner lessons. Reused the current Trace2
  and storage documentation and the JavaScript measurement owner.
- Files touched: New G13-5.1 leaf, domain13 and track indexes and active LOG.
- Links: Added precise measurement, acquisition, maintenance,
  distribution and runtime owners. Marked domain13 complete.
- Verification: Confirmed all nine leaves and index entries.
  Reran all eight Bash fixtures on Git 2.56.1/Bash 5.3.9, with
  Python 3.14.4 where needed. All passed, including the expected
  filesystem monitor limitation path. Navigation, required headings
  and whitespace passed. The new mixed report is constructed.
- Remaining: 17 revision2 units beginning G14-1.1 and ending G15-4.1.

#### G14-1.1 — Repository trust configuration and executable surfaces

- Done: Opened repository operations with a trust inventory, protected
  ownership and bare-store checks, and safe inspection of distinct
  tracked and local executable surfaces.
- Research: Searched the track for config, hook, filter, submodule
  and hosted trust owners. Read current safe settings and Git's
  ownership hardening account on 2026-12-01. Kept the case to defensive
  inspection and current supported behavior. No untrusted code ran.
- Files touched: New G14-1.1 leaf, domain14 and track indexes and active LOG.
- Links: Opened the implemented domain with precise config, automation,
  filters and submodule owners.
- Verification: First full run found the gitlink directory had not
  been materialized as an empty placeholder. Added it and reran
  all commands on Git 2.56.1/Bash 5.3.9. Listed the known configured
  hook and filter, exact gitlink and reserved URL without execution
  or fetch. Synthetic ownership refusal ignored the local trust
  entry. Normal own-repository check passed. Explicit bare policy
  rejected implicit discovery and accepted the known selected path.
  Navigation, headings and whitespace passed.
- Remaining: 16 revision2 units beginning G14-1.2 and ending G15-4.1.

#### G14-1.2 — Credential exposure and history-removal decisions

- Done: Added issuer-first containment, a dummy credential model and
  evidence for current, historical and independently retained copies.
- Research: Searched the track for credentials, workflow artifacts and
  rewritten publication. Read current GitHub sensitive-data removal,
  copy/support limitations and workflow-log secret scanning on
  2026-12-01. Read GitHub's first-hand 2026 triage account and kept
  its rotation, retention and rewrite decisions grounded in this fixture.
- Files touched: New G14-1.2 leaf, domain14 index and active LOG.
- Links: Added the implemented entry and focused trust, job credentials
  and rewrite publication owners.
- Verification: Full fixture passed on Git 2.56.1/Bash 5.3.9.
  Dummy issuer accepted the initial value and rejected it after
  replacement. HEAD had no marker while its older commit and prior
  clone retained the file. The intended new local file was ignored.
  No live secret, issuer, fork or hosted scanning was used.
  Navigation, required headings and whitespace passed.
- Remaining: 15 revision2 units beginning G14-2.1 and ending G15-4.1.

#### G14-2.1 — Verify object integrity and diagnose missing data

- Done: Added integrity triage and an isolated missing-blob case
  repaired from independently validated content while preserving evidence.
- Research: Searched the track for local recovery, packs and
  promisor ownership. Read current fsck validity/connectivity and
  partial clone contracts on 2026-12-01. Read Pro Git's original
  data recovery walkthrough and kept storage manipulation limited
  to a known disposable loose object.
- Files touched: New G14-2.1 leaf, domain14 index and active LOG.
- Links: Opened implemented integrity section with focused object,
  reflog, promisor and retention owners.
- Verification: Full fixture passed on Git 2.56.1/Bash 5.3.9.
  Healthy copy passed strict fsck and affected copy retained
  HEAD and tree while fsck failed with the exact missing blob.
  Repaired independent copy wrote identical blob ID, passed strict
  fsck and reproduced exact committed bytes. Damaged store and
  removed loose file remained available as evidence. Navigation,
  required headings and whitespace passed.
- Remaining: 14 revision2 units beginning G14-2.2 and ending G15-4.1.

#### G14-2.2 — Bundles mirrors backups and restore drills

- Done: Added a backup scope comparison, full and incremental
  restore drill and explicit external-data verification boundaries.
- Research: Searched the track for object repair, Git LFS, submodule
  and release custody owners. Read current bundle, clone/mirror and
  GitHub backup guidance, and Pro Git's original offline bundle
  example on 2026-12-01.
- Files touched: New G14-2.2 leaf, domain14 index and active LOG.
- Links: Added the implemented entry and focused external content,
  integrity, release and retention owners.
- Verification: Whole fixture passed on Git 2.56.1/Bash 5.3.9.
  Verified backup checksums and exact branch/tag/note refs in
  mirror and bundle restore. Empty repo rejected incremental
  prerequisite, baseline accepted and fetched it. Fresh consumer
  read the next report, passed strict fsck and had no local draft
  or config before explicit restoration. Navigation, required
  headings and whitespace passed. Hosted metadata and external
  payload restore remain scope guidance, not executed here.
- Remaining: 13 revision2 units beginning G14-3.1 and ending G15-4.1.

#### G14-3.1 — Plan and verify a filter-repo rewrite

- Done: Added analysis-first scoped history filtering with historical
  path names, explicit old/new maps, retained content and fresh readback.
- Research: Searched the track for exposure decisions, backup and
  expected remote-state owners. Read the upstream filter-repo
  release and tagged map, rename and fresh-clone documentation,
  plus Git's filter-branch warning on 2026-12-01.
- Runtime: Cloned the official v2.47.0 tag in
  /tmp/tutorial-filter-repo.4PQEkx. Public refs confirmed tag object
  cbad6503f5de690c9d5a376d900136691c330793 and peeled commit
  6f79afc8c90c592a3052e6cc53c2ca8907515bca. Actual executable
  reports a40bce548d2c. No workspace installation.
- Files touched: New G14-3.1 leaf, domain14 index and active LOG.
- Links: Opened implemented migration section with precise exposure,
  restoration and lease owners.
- Verification: Full fixture passed on Git 2.56.1/Bash 5.3.9
  and filter-repo v2.47.0. Analysis report existed, both historical
  paths disappeared, actual commit and ref maps matched and the
  original baseline ID survived. Approved table was readable on
  main, archive and tag. Fresh clone matched the retained manual and
  strict fsck passed. Original remained unchanged. Navigation, headings
  and whitespace passed. No live repository rewrite or push.
- Remaining: 12 revision2 units beginning G14-3.2 and ending G15-4.1.

#### G14-3.2 — Split combine and move repositories

- Done: Added a component extraction, explicit ref move and
  unsquashed composition, with hosted migration evidence boundaries.
- Research: Searched the track for composition, backup and hosted
  access owners. Read tagged filter-repo directory and tag options
  and current GitHub transfer and duplication references on
  2026-12-01. Reused the earlier tested subtree behavior.
- Files touched: New G14-3.2 leaf, domain14 index and active LOG.
- Links: Added the implemented entry and focused filtering,
  composition, backup and service-transfer sources.
- Verification: Whole fixture passed on Git 2.56.1/Bash 5.3.9,
  packaged subtree and filter-repo v2.47.0. Removed platform-only
  history and checked exact main, maintenance and renamed tag bytes.
  New local bare destination matched the complete extracted ref
  inventory and passed strict fsck. Consumer retained imported
  ancestry and guide and read Report v2. Original tip unchanged.
  Navigation, headings and whitespace passed. No hosted move.
- Remaining: 11 revision2 units beginning G14-3.3 and ending G15-4.1.

#### G14-3.3 — Coordinate cutover without reintroducing old history

- Done: Added a freeze and rollback decision, exact Git/LFS cutover
  readiness check and stale writer rejection in a disposable migration.
- Research: Searched the track for LFS, ref lease and migration
  owners. Read current GitHub duplication, Git LFS v3.8.1 upload
  scope and Git's push rules on 2026-12-01. Reused the earlier
  first-hand exposure and backup examples for the repair boundary.
- Files touched: New G14-3.3 leaf, domain14 index and active LOG.
- Links: Added the implemented entry and focused move,
  LFS and rewritten publication owners.
- Verification: Whole fixture passed on Git 2.56.1, Bash 5.3.9,
  Git LFS 3.8.1 and Python 3.14.4. Ref inventories matched while
  pull reported the expected remote missing object. Explicit upload
  repaired two readers with exact 4,096-byte payload and LFS fsck.
  Later stale push was rejected, accepted destination tip and frozen
  source remained correct. Navigation, headings and whitespace
  passed. No hosted cutover or access changes.
- Remaining: 10 revision2 units beginning G14-4.1 and ending G15-4.1.

#### G14-4.1 — Rehearse a leaked dummy credential and repository cutover

- Done: Added a local containment, restorable backup, scoped rewrite,
  destination verification and safe independent contributor replay.
- Research: Searched the track for exposure, restore, filter and
  patch owners. Read the tagged sensitive-data-removal and no-fetch
  semantics and current GitHub removal guidance. The fixture's
  already frozen mirror scopes the choice to skip a second fetch.
- Files touched: New G14-4.1 leaf, domain14 index and active LOG.
- Links: Opened implemented assessment with focused exposure,
  maps, restore, cutover and patch owners.
- Verification: Whole fixture passed on Git 2.56.1/Bash 5.3.9
  and filter-repo v2.47.0. Issuer model rejected the old value.
  Full bundle restored old exact ref and marker under restricted
  scope. Mapped main, published two exact local refs, replayed only
  example.txt with the clean parent and verified a fresh consumer.
  Strict fsck and tracked-content scan across all reachable commits
  passed. Old source retained its original tip. No live secret,
  issuer or hosted operation. Navigation, headings and whitespace passed.
- Remaining: 9 revision2 units beginning G14-5.1 and ending G15-4.1.

#### G14-5.1 — Boundaries of repository operations

- Done: Added a constructed triage for Git restoration, release
  custody and issuer records, with incident ownership. Completed domain 14.
- Research: Searched the implemented domain and earlier recovery,
  authentication, release and incident vocabulary owners. Read
  NIST SP 800-61 Rev. 3 overview on 2026-12-01 for the wider
  organizational response boundary.
- Files touched: New G14-5.1 leaf, domain14 and track indexes and active LOG.
- Links: Added precise trust, integrity, cutover, release, access
  and incident owner routes. Marked domain14 complete.
- Verification: Confirmed nine leaves and index entries. Reran
  all eight full Bash fixtures with Git 2.56.1/Bash 5.3.9,
  filter-repo v2.47.0 and LFS 3.8.1 where required. All passed.
  Navigation, required headings and whitespace passed.
  The new synthesis contains no executable blocks.
- Remaining: 8 revision2 units beginning G15-1.1 and ending G15-4.1.

#### G15-1.1 — Integrate independent changes under an urgent release

- Done: Opened final projects with an urgent backport, separate
  release worktree, extracted package and semantic merge repair.
- Research: Searched the track for worktree, backport, release and
  semantic integration owners. Rechecked Git merge pause, cherry-pick
  provenance and archive contracts on 2026-12-01. Carried over the
  JavaScript benchmark's observable behavior fixtures.
- Files touched: New G15-1.1 leaf, domain15 and track indexes and active LOG.
- Links: Opened the final implemented domain and precise worktree,
  backport and release evidence owners.
- Verification: Full fixture passed on Git 2.56.1/Bash 5.3.9.
  Independent allocations 19 and 19 passed while clean merge 22 failed
  with status 1. Backported only ticket validation, retained prior
  12/4 allocation and produced an exact tagged archive whose extracted
  request check accepted 3 and rejected negative with status 2. Hashed
  archive. Reconciled to 20, checked both parents and exact main and
  maintenance refs in fresh reader. Navigation, headings and whitespace
  passed. No hosted release or admission operation.
- Remaining: 7 revision2 units beginning G15-1.2 and ending G15-4.1.

#### G15-1.2 — Reproduce and repair a failing contributor pipeline

- Done: Added a contributor assessment with an observed stale base,
  shallow history, behavioral failure, corrected candidate and
  least-privilege hosted workflow.
- Research: Searched the track for remote observation, candidate
  events, version, contribution trust and gate owners. Rechecked
  current event rules, checkout v7.0.1 depth and secure PR event
  guidance on 2026-12-01.
- Files touched: New G15-1.2 leaf, domain15 index and active LOG.
- Links: Added the implemented entry and focused version,
  trust, check and branch enforcement owners.
- Verification: Whole fixture passed on Git 2.56.1/Bash 5.3.9.
  Tracking was stale then matched advertised base. Verified merge
  parents, same SHA failure status 3 shallow and 4 after depth fix,
  wrong candidate status 2 and corrected Ready. Exact YAML passed
  actionlint 1.7.12. Exact runner command passed correct SHA and
  rejected wrong one. Navigation, headings and whitespace passed.
  No fork workflow or hosted rule was executed.
- Remaining: 6 revision2 units beginning G15-1.3 and ending G15-4.1.

#### G15-1.3 — Migrate a growing repository without losing reproducibility

- Done: Added a forward LFS, unchanged historical release and sparse
  consumer migration with exact ref, payload and behavior verification.
- Research: Searched the track for composition, LFS, sparse selection
  and cutover owners. Read current sparse options, GitHub duplication
  and Git LFS v3.8.1 pull scope and attribute handling on 2026-12-01.
- Files touched: New G15-1.3 leaf, domain15 index and active LOG.
- Links: Added the implemented entry and focused composition, external
  payload, sparse path and release evidence owners.
- Verification: Whole fixture passed on Git 2.56.1, Bash 5.3.9,
  Git LFS 3.8.1 and Python 3.14.4. Old tag and 4,096-byte Git
  payload matched, new LFS pointer digest matched its 8,192
  expected bytes, exact refs moved and fresh sparse consumer
  failed checksum before hydration and passed after it. Git/LFS
  integrity and clean state passed. Git reported sparse-index
  expansion during verification, with no speed claim. Navigation,
  required headings and whitespace passed. No hosted move.
- Remaining: 5 revision2 units beginning G15-2.1 and ending G15-4.1.

#### G15-2.1 — Defend a team Git policy from constraints

- Done: Added a constructed team-policy defense and worked
  decisions for integration, review, support, recovery and release.
  Added three constraint changes with distinct reasoned responses.
- Research: Searched the track for history policy, rulesets,
  queue and recovery owners. Rechecked available rules and read
  GitHub Engineering's queue adoption case on 2026-12-01.
  Used its measured workload as motivation with bounded relevance.
- Files touched: New G15-2.1 leaf, domain15 index and active LOG.
- Links: Opened implemented expert section with precise policy,
  queue, release and recovery owners.
- Verification: Navigation, required headings and whitespace
  passed. Matched each worked decision and changed constraint
  to a locally documented owner and observation. The scenario
  is constructed and contains no executable or hosted checks.
- Remaining: 4 revision2 units beginning G15-2.2 and ending G15-4.1.

#### G15-2.2 — Investigate an unfamiliar history and challenge claims

- Done: Added a lab and worked assessment of graph, payload, signer,
  review and status claims in an unfamiliar repository.
- Research: Searched the track for investigation, signing, partial
  clone and measurement owners. Read git-rev-list first-parent
  traversal, allowed-signers verification and partial clone semantics
  against current Git documentation on 2026-12-01.
- Files touched: New G15-2.2 leaf, domain15 index and active LOG.
- Links: Added the implemented entry and focused graph, trust,
  promisor and equivalent-work measurement owners.
- Verification: Whole fixture passed on Git 2.56.1, Bash 5.3.9
  and OpenSSH 10.2p1. Confirmed both merge parents, common
  base and unequal traversal counts, good signature against the
  fixture allowlist, an initially missing blob and successful local
  read after hydration, and a draft seen by only one status mode.
  Navigation, required headings and whitespace passed.
- Remaining: 3 revision2 units beginning G15-3.1 and ending G15-4.1.

#### G15-3.1 — Teach state transitions and diagnose misconceptions

- Done: Added a predict-observe-explain session with scripted feedback,
  targeted preservation and a changed-condition transfer prompt.
- Research: Searched the track for snapshot, index and restore owners
  and compared the ITVocabulary assessment lesson. Read the ANU
  classroom procedure and current Git restore, diff and index
  revision references on 2026-12-01.
- Files touched: New G15-3.1 leaf, domain15 index and active LOG.
- Links: Opened the mentoring section and connected precise comparison,
  first snapshot and restoration owners.
- Verification: All three Bash blocks ran in order on Git 2.56.1.
  Observed staged 10→20, working 20→30 and all relevant status
  columns. Exact assertions proved recorded, staged and working
  contents after both restores, unchanged HEAD and preserved draft.
  Navigation, required headings and whitespace passed. The coaching
  dialogue is scripted.
- Remaining: 2 revision2 units beginning G15-3.2 and ending G15-4.1.

#### G15-3.2 — Review repository practices and conduct a practical interview

- Done: Added a duplicate-triage interview with a reproducible history,
  worked decisions, actionable review feedback and a transfer rubric.
- Research: Searched the track for review, status checks and
  contribution assessments. Read the JavaScript worked Q&A,
  Git cherry and revert references, current GitHub check guidance,
  Google's original review guidance and CMU's rubric guidance.
- Files touched: New G15-3.2 leaf, domain15 index and active LOG.
- Links: Added the implemented entry and focused review, governance
  and assessment owners.
- Verification: Bash fixture passed on Git 2.56.1. Exact assertions
  distinguished non-ancestral proposal, equivalent patch, ISO at
  adoption and locale after the revert. Navigation, required headings
  and whitespace passed. Hosted card and interview are constructed.
- Remaining: 1 revision2 unit, G15-4.1.

#### G15-4.1 — A continuing learning and ownership map

- Done: Added a decision-based map of canonical owners, a Git/team/host
  comparison and a practical plan for later stable-version deltas.
  Marked the domain and complete Git track in the navigation.
- Research: Searched the entire track for owner and overlap leaves,
  then read the current Git project workflow, GitHub ruleset overview
  and official Git 2.56.1 listing on 2026-12-01. Applied PROMPT
  section 5 to later updates and compatibility navigation.
- Files touched: New G15-4.1 leaf, domain15 index, Git track index,
  root index and active LOG.
- Links: Added the final lesson entry and verified owner paths for
  remotes, recovery, contribution, release, automation and operations.
- Verification: Navigation, required headings and whitespace passed.
  All eight domain15 leaves are present. Re-ran eight Bash blocks
  across all six executable domain15 lessons on Git 2.56.1 and linted
  the exact contributor workflow YAML with actionlint 1.7.12. The map
  itself has no executable sample. Hosted enforcement was documented.
- Remaining: Zero revision2 units. Verify committed scope and close.

### Session 3 closeout — 2026-12-01

- Done: Approved revision 2 is complete through G15-4.1 in `23b280a5`.
  Delivered the 143 approved outcomes plus the recorded in-scope stacked PR
  outcome, across 15 domains. No remaining implementation or approval gate.
- Coverage: Reconciled the two curriculum tables with the exact 144 lesson IDs,
  titles and section paths, the 144 corresponding evidence entries, and the
  144 distinct, ordered creation commits. Each commit contains its own lesson,
  domain index and contemporaneous LOG entry. Checked all 15 completed domain
  links and the root Git row, and ran the track-local link and required heading
  checks. The domain counters from 01 through 15 are 8, 9, 9, 9, 10, 9, 10,
  13, 9, 10, 12, 10, 9, 9 and 8.
- Verification: Per-unit entries above record actual executed commands,
  expected failure assertions, source inspections and static checks. At the
  final domain boundary the six executable leaves ran again as eight Bash
  blocks and the exact domain 15 workflow passed actionlint. Domain 11's
  completion check linted its eight workflow examples. Tightened per-fence
  failure detection and reran the 21 earlier multifence labs recorded above.
  The Linux monitor daemon reached the inotify watch limit in its fixture.
  The independent cache checks passed. No cold-filesystem timing is claimed.
- Evidence boundary: Local fixtures exercised Git 2.56.1, with recorded tool
  versions and platform limits. Hosted workflows and enforcement were
  documented against primary sources and tested locally where applicable.
  Public hosted reads were performed as recorded. No live hosted PR, workflow,
  ruleset, release or account change was performed for a lesson.
- Final lesson sources: The official [Git install listing](https://git-scm.com/install/)
  confirmed the version on 2026-12-01. The [Git workflow guide](https://git-scm.com/docs/gitworkflows)
  informed the candidate rehearsal example and the
  [GitHub ruleset overview](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets)
  anchored the service boundary. The last mentoring leaves applied
  [ANU's teaching procedure](https://learningandteaching.anu.edu.au/resources/predict-observe-explain-activity/),
  [Google's review practice](https://google.github.io/eng-practices/review/reviewer/comments.html)
  and [CMU's rubric guidance](https://www.cmu.edu/teaching/designteach/teach/rubrics.html).
  The fixture checked the narrower historical claim in the
  [Git cherry reference](https://git-scm.com/docs/git-cherry) and the scope of
  old results follows [GitHub's required-check guidance](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/troubleshooting-required-status-checks).
- Files touched: This closeout updates only `README/Git/LOG.md`. The two prior
  closed sessions remain unchanged. The earlier requested remote sync was
  recorded through `8b9be652`. This closeout records the local branch.
- Next: The approved Git track is complete. Future curriculum changes follow
  the normal update workflow.
