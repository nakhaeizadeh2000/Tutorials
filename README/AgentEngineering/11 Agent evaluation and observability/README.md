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

[← Back to track](<../README.md>)
