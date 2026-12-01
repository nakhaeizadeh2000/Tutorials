# Agent evaluation and observability

Build held-out evidence, compare execution policies fairly, and use redacted traces to inform releases.

## 1. Evaluation design

### [1.1. Datasets tasks and graders](<sections/1. Evaluation design/1.1. Datasets tasks and graders.md>)

1. **Name the task, trial and expected result** — Specify the isolated starting state and a success criterion visible to the grader.
2. **Grade the environment instead of the narrative** — Check a correct mutation, an ambiguous request and a denied operation from observed state.

### [1.2. Rule-based human and model grading](<sections/1. Evaluation design/1.2. Rule-based human and model grading.md>)

1. **Assign each criterion to a capable grader** — Keep hard checks authoritative and define how subjective grades get reviewed.
2. **Measure disagreement and order sensitivity** — Use saved ratings to identify where a model judge requires calibration.

### [1.3. Repeated trials and fair comparisons](<sections/1. Evaluation design/1.3. Repeated trials and fair comparisons.md>)

1. **Hold tasks, budgets and criteria fixed** — Use paired trials with reset environments, task slices and comparable ceilings.
2. **Calculate quality, time and spend together** — Reproduce a paired toy comparison and explain where selective dispatch helps.
3. **Compare GPT-6.2 Sol policies on this repository's work** — Run the Medium, High and verifier-triggered policies and interpret measured accuracy, elapsed time and credits.

## 2. Traces and release evidence

### [2.1. Instrumentation and privacy](<sections/2. Traces and release evidence/2.1. Instrumentation and privacy.md>)

1. **Record one trace across roles and tools** — Represent the run, worker, model request and verifier as related spans with useful outcomes.
2. **Run the real local exporter with an attribute allowlist** — Test four related spans and assert that document text and credentials stay out of exported fields.

### [2.2. Trace grading and failure attribution](<sections/2. Traces and release evidence/2.2. Trace grading and failure attribution.md>)

1. **Classify the earliest demonstrated failure** — Compare trace evidence with a trusted outcome and retain unknowns.
2. **Run controlled failure pairs** — Identify the owning layer using a different evidence pattern for each fixture.

### [2.3. Regression gates shadow runs and canaries](<sections/2. Traces and release evidence/2.3. Regression gates shadow runs and canaries.md>)

1. **Predefine promotion and stop criteria** — Choose thresholds, minimum sample and a reversible change owner.
2. **Run a failing canary and verify recovery** — Prove the old route returns and preserves existing approvals.

## 3. Overlaps to avoid

### [3.1. Evaluation boundaries](<sections/3. Overlaps to avoid/3.1. Evaluation boundaries.md>)

1. **Match the result to its population and owner** — Distinguish feature tests, benchmark outcomes, product goals and observed telemetry.
2. **Write a claim with a verifiable limit** — Explain what a better offline score supports and which rollout signal would extend it.

[← Back to track](<../README.md>)
