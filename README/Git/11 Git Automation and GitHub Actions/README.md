# Git Automation and GitHub Actions

Write reliable Git checks and reason about which event, revision and permissions
govern a GitHub Actions run. Complete
[repository composition](<../10 Repository Composition Portability and Large Assets/README.md>)
first. Lessons distinguish local execution,
documented hosted behavior and actual service runs.

## 1. Reliable local automation

### [1.1. Script Git with stable output and explicit revisions](<sections/1. Reliable local automation/1.1. Script Git with stable output and explicit revisions.md>)

1. **Choose output by the question the script must answer** using documented formats and explicit scope.
2. **Parse a rename and a newline-containing path without splitting them** using a NUL-delimited status stream.
3. **Freeze revision inputs and handle command-specific statuses** by carrying verified IDs and checking operation results.

### [1.2. Hooks configuration invocation and enforcement limits](<sections/1. Reliable local automation/1.2. Hooks configuration invocation and enforcement limits.md>)

1. **Find the event and the effective commands** across configured hooks and an executable hook directory.
2. **Test a real commit rejection and a successful retry** against staged contents.
3. **Decide which checks may run together and where approval belongs** using event restrictions and shared policy.

### [1.3. Aliases templates and reproducible repository checks](<sections/1. Reliable local automation/1.3. Aliases templates and reproducible repository checks.md>)

1. **Choose an alias, a script or a message template for its purpose** and keep command behavior inspectable.
2. **Check a captured staged tree while leaving unrelated edits in place** and verify that the recorded tree matches.
3. **Decide which behavior belongs in a shared workflow** by recording the checked input and choosing the enforcement point.

## 2. Actions execution model

### [2.1. Workflows events jobs steps and runners](<sections/2. Actions execution model/2.1. Workflows events jobs steps and runners.md>)

1. **Connect an event, workflow, job and runner** with YAML and context boundaries.
2. **Build and interpret a minimal push check** using the event revision and observed behavior.
3. **Distinguish a workflow check from a local rehearsal** by identifying what each run actually exercises.

### [2.2. Pull-request push and merge-group checks](<sections/2. Actions execution model/2.2. Pull-request push and merge-group checks.md>)

1. **Choose the event and the revision it should check** for a push, proposal or group candidate.
2. **Use one stable check name and verify its actual input** through an explicit checkout assertion.
3. **Diagnose a missing, skipped or wrongly scoped result** from event, job and revision evidence.

### [2.3. Matrices dependencies concurrency and reusable workflows](<sections/2. Actions execution model/2.3. Matrices dependencies concurrency and reusable workflows.md>)

1. **Choose the rows, dependency and failure policy** for a bounded set of supported profiles.
2. **Call a workflow once per profile and summarize the result** with an explicit input and stable check.
3. **Decide which work can be superseded** when another run shares the concurrency group.
4. **Find the first failing row and verify the result** using preserved outcomes and a corrected candidate.

## 3. Data and trust boundaries

### [3.1. Checkout depth caches artifacts and retention](<sections/3. Data and trust boundaries/3.1. Checkout depth caches artifacts and retention.md>)

1. **Prove why the same commit gives a different version result** by fetching a tag and then restoring ancestry.
2. **Choose storage by what a later job needs** from dependencies, workflow runs or a release record.
3. **Hand off a version report and verify its source** using an artifact ID and expected revision.

### [3.2. Tokens secrets permissions and untrusted contributions](<sections/3. Data and trust boundaries/3.2. Tokens secrets permissions and untrusted contributions.md>)

1. **Give each job only the authority it uses** across the job token and additional credentials.
2. **Choose the event and protect the contribution boundary** by identifying input ownership and job authority.
3. **Validate metadata without generating shell code** with a no-checkout, empty-permissions title check.
4. **Review and pin the code a workflow imports** using reviewed source identities and current lockfile scope.

### [3.3. Runners environments and release automation boundaries](<sections/3. Data and trust boundaries/3.3. Runners environments and release automation boundaries.md>)

1. **Choose a runner by its access and lifetime** and account for operator responsibilities.
2. **Put the approval on the job that needs it** across repository settings and reusable calls.
3. **Rehearse the protected handoff without publishing** by comparing revision and package bytes.
4. **Understand short-lived identity at the destination** through job claims and trust policy.

## 4. Hosted integrations

### [4.1. GitHub API pagination rate limits and webhooks](<sections/4. Hosted integrations/4.1. GitHub API pagination rate limits and webhooks.md>)

1. **Read every page of a bounded public report** using the next link and an explicit completion condition.
2. **Classify errors before retrying** from status and rate-limit evidence.
3. **Validate the original bytes before processing an event** and account for delivery recovery.

## 5. Automation assessment

### [5.1. Build and review a repository change gate](<sections/5. Automation assessment/5.1. Build and review a repository change gate.md>)

1. **Define what must fail and what must pass** using actual commits and observable outcomes.
2. **Attach the gate to the candidate that needs approval** and identify rule evidence.
3. **Review a proposed fork workflow before allowing it** by mapping inputs, runners and authority.

## 6. Overlaps to avoid

### [6.1. Boundaries of repository automation](<sections/6. Overlaps to avoid/6.1. Boundaries of repository automation.md>)

1. **Route the question to the control that owns it** from local input to hosted admission and delivery.
2. **Follow the identity through approval and delivery** using the records for a constructed handoff.

[← Back to Git and GitHub](<../README.md>)
