# Repository Scale Performance and Maintenance

Measure the Git work that dominates your workload, reduce it where
appropriate and verify the resulting history, checkout and storage.
Complete [Git objects references and protocols](<../12 Git Objects References and Protocols/README.md>)
first.

## 1. Diagnose before optimizing

### [1.1. Measure repository shape and command cost](<sections/1. Diagnose before optimizing/1.1. Measure repository shape and command cost.md>)

1. **Record the workload and repository shape** with counts and environment evidence.
2. **Time the command and inspect its execution separately** using repeat samples and Trace2.
3. **Locate the expensive stage before changing it** across filesystem, graph, transfer and server work.

### [1.2. Read cloning and indexing case studies critically](<sections/1. Diagnose before optimizing/1.2. Read cloning and indexing case studies critically.md>)

1. **Extract the conditions behind each claim** about clone costs and indexed history.
2. **Reproduce a bounded comparison with an identical result** by toggling one query structure.
3. **Decide which conclusion transfers** using workload, sample spread and later cost.

## 2. Reduce the work requested

### [2.1. Sparse checkout cone mode and sparse index](<sections/2. Reduce the work requested/2.1. Sparse checkout cone mode and sparse index.md>)

1. **Choose directories and predict which files appear** including parent-level paths.
2. **Compare checkout selection, index entries and committed files** in the same repository.
3. **Diagnose an expanded working set before shrinking it** while retaining local edits.

### [2.2. Partial shallow and full clone trade-offs](<sections/2. Reduce the work requested/2.2. Partial shallow and full clone trade-offs.md>)

1. **Choose the history and content the consumer actually needs** for connected and offline use.
2. **Compare initial transfer, checkout and a later fetch** with measured pack bytes and exact outputs.
3. **Translate the observations into separate decisions** for developers and CI.

### [2.3. Filesystem monitor untracked cache and index tuning](<sections/2. Reduce the work requested/2.3. Filesystem monitor untracked cache and index tuning.md>)

1. **Match the setting to the work you measured** in status and index maintenance.
2. **Compare status cost and invalidate a cached directory** without changing the report's scope.
3. **Troubleshoot with a fresh comparison** and verify monitor and filesystem support.

## 3. Maintain repository structures

### [3.1. Commit graphs Bloom filters bitmaps and multi-pack indexes](<sections/3. Maintain repository structures/3.1. Commit graphs Bloom filters bitmaps and multi-pack indexes.md>)

1. **Choose an auxiliary structure by the question** the operation needs to answer.
2. **Verify the structures on a declared graph and pack layout** against ordinary results.
3. **Maintain and measure only what the workload uses** with modern format compatibility in mind.

### [3.2. Scheduled maintenance garbage collection and pruning](<sections/3. Maintain repository structures/3.2. Scheduled maintenance garbage collection and pruning.md>)

1. **Find the strategy and the task that will run** by inspecting maintenance configuration.
2. **Preview pruning and prove what a repack preserves** with exact objects and a recovery ref.
3. **Plan retention and coordinate writers** for a shared repository.

## 4. Scale assessment

### [4.1. Optimize a slow repository with a reproducible report](<sections/4. Scale assessment/4.1. Optimize a slow repository with a reproducible report.md>)

1. **State the hypothesis and acceptance criteria** for a single index change.
2. **Change one setting and measure the same work** across initial status, repeats and later fetch.
3. **Write the report and justify what remains uncertain** with an exact result comparison.

## 5. Overlaps to avoid

### [5.1. Boundaries of repository performance](<sections/5. Overlaps to avoid/5.1. Boundaries of repository performance.md>)

1. **Route a measurement to its owner** across checkout, transfer, history and runtime.
2. **Triage a mixed report without losing recovery evidence** before changing retention.

[← Back to Git and GitHub](<../README.md>)
