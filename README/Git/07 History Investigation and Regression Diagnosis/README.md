# History Investigation and Regression Diagnosis

Select the right historical evidence, locate changes and test explanations of
regressions. Complete [history editing and patch workflows](<../06 History Editing and Patch Workflows/README.md>)
first. This domain is in progress; only implemented lessons are linked below.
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

[← Back to Git and GitHub](<../README.md>)
