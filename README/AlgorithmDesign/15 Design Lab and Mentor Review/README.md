# Algorithm Design Capstone and Mentor Review

Build a planner for jobs with prerequisites and workers with skills.
Verify its answers against a small exhaustive reference and defend its
limits under a changing workload. Use the same reasoning to review a
different algorithm design.

## 1. Design and build

### [1.1. Planner Contract and Exhaustive Reference](<sections/1. Design and build/1.1. Planner Contract and Exhaustive Reference.md>)

1. **Model jobs, windows and worker capacity.** State separate deliverables for prerequisites and one fixed window.
2. **Build a tiny exact reference.** Enumerate legal assignments and keep the largest.
3. **Test feasibility, cycles and ties.** Choose fixtures that expose the constraints the fast planner must preserve.

### [1.2. Planner Algorithms and Changing Requirements](<sections/1. Design and build/1.2. Planner Algorithms and Changing Requirements.md>)

1. **Produce a deterministic dependency result.** Return a topological order, critical path and finish lower bound or real cycle evidence.
2. **Optimize one ready snapshot.** Build a matching network and recover assigned IDs.
3. **Revisit the model when requirements change.** Distinguish pair costs and cross-window constraints from cardinality.

[Back to Algorithm Design](<../README.md>)
