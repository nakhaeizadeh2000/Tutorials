# History Investigation and Regression Diagnosis

Select the right historical evidence, locate changes and test explanations of
regressions. Complete [history editing and patch workflows](<../06 History Editing and Patch Workflows/README.md>)
first. All ten approved lessons in this domain are complete.
Basic pre-commit inspection remains in domain 02; this domain investigates
already recorded history.

## 1. Selecting history

### [1.1. Revision expressions ancestry and merge bases](<sections/1. Selecting history/1.1. Revision expressions ancestry and merge bases.md>)

1. **Resolve a revision to the required recorded object:** Distinguish changing names, verified commit IDs and parent selectors.
2. **Distinguish parent choice from traversal through the whole history:** Compare first-parent and all-parent views using direct relationships.
3. **Find the best common ancestry without assuming a single base:** Reproduce two valid merge bases and test ancestry explicitly.

### [1.2. Two-dot and three-dot for log and diff](<sections/1. Selecting history/1.2. Two-dot and three-dot for log and diff.md>)

1. **Choose a commit set for log and endpoints for diff:** Distinguish directional reachability, symmetric membership and merge-base file comparisons.
2. **Observe independent main changes in endpoint and proposal comparisons:** Verify changing views and the actual retained integration contents.
3. **Interpret a GitHub comparison with its actual base and head context:** Use documented PR/Compare limits without treating a focused diff as a behavior check.

### [1.3. Path history renames and simplification](<sections/1. Selecting history/1.3. Path history renames and simplification.md>)

1. **Follow a current path across inferred renames:** Compare ordinary, followed and exact-only views with direct earlier contents.
2. **Recognize path-history simplification at a merge:** Expose an omitted ancestor through full-history and the integrating merge through show-pulls.
3. **Choose a broader view without mistaking it for raw parent evidence:** Record query settings and verify relationships outside a filtered display.

## 2. Locating a cause

### [2.1. Search history with grep pickaxe and blame](<sections/2. Locating a cause/2.1. Search history with grep pickaxe and blame.md>)

1. **Choose snapshot text, message text or patch history as the search subject:** Select the tool from the question rather than similar names.
2. **Observe occurrence-count searches and changed-line searches separately:** Locate a changed value while explaining generic S and G differences.
3. **Use annotation to recover context without assigning fault:** Compare formatting attribution, ignored revisions and line history with unchanged runtime behavior.

### [2.2. Manual and automated bisect](<sections/2. Locating a cause/2.2. Manual and automated bisect.md>)

1. **Define the property and verify the search bounds:** Distinguish contract failure, untestable revision and harness failure.
2. **Make an observed manual decision and run the same predicate automatically:** Locate a seeded numerical regression while retaining classifications.
3. **Preserve the observations and choose the exit checkout deliberately:** Verify ordinary cleanup and current automatic original/found reset behavior.

### [2.3. Bisect limits and semantic regression](<sections/2. Locating a cause/2.3. Bisect limits and semantic regression.md>)

1. **Separate an unstable predicate from a changing product property:** Observe inconsistent external state and an introduction/fix/reintroduction history.
2. **Keep an ambiguous skipped boundary ambiguous:** Reproduce an inconclusive search and state what runtime evidence cannot settle.
3. **Explain a bad merge through the interaction of its good parents:** Compare search scopes and validate a repair for the incompatible caller.

## 3. Historical evidence

### [3.1. Diff algorithms context and review limits](<sections/3. Historical evidence/3.1. Diff algorithms context and review limits.md>)

1. **Change the alignment without changing the recorded endpoints:** Compare four reconstructing patches and move highlighting without inferring behavior.
2. **Use filtered views as aids and recover the omitted evidence:** Reproduce an empty whitespace view that hides changed program output.
3. **Choose a merge comparison from the question about integration:** Compare combined, first-parent, separate-parent and remerge evidence with direct recorded files.

### [3.2. Explain a regression through an evidence packet](<sections/3. Historical evidence/3.2. Explain a regression through an evidence packet.md>)

1. **Preserve the reproduction and the exact historical question:** Capture source points, queries and actual boundary results for an arithmetic regression.
2. **Explain the mechanism and the intervention separately from correlation:** Connect a narrow correction to the failed rule and contrasting cases.
3. **State the affected range and preserve unanswered questions:** Distinguish tested source points from published artifacts and untested supported variants.

## 4. Investigation assessment

### [4.1. Find and explain a seeded regression](<sections/4. Investigation assessment/4.1. Find and explain a seeded regression.md>)

1. **Plan an investigation from a supplied contract and preservation constraints:** Define stable cases and historical-layout support before searching.
2. **Execute the search and verify a narrow correction in an isolated checkout:** Find the exact status-matching boundary and preserve all unfinished primary inputs.
3. **Explain the result and evaluate an interview answer:** Supply reproducible evidence, mechanism, correction and scoped uncertainty beyond command trivia.

## 5. Overlaps to avoid

### [5.1. Boundaries of history investigation](<sections/5. Overlaps to avoid/5.1. Boundaries of history investigation.md>)

1. **Return historical questions to their precise explanation:** Select the existing owner for ancestry, queries, search limits or review views.
2. **Separate investigation from preparation, policy and runtime evidence:** Route new changes, publication, release and measurement to their proper responsibilities.
3. **Write a scoped handoff from mixed historical evidence:** Preserve a source conclusion while keeping artifact, deployment, timing and skipped-boundary uncertainty explicit.

[← Back to Git and GitHub](<../README.md>)
