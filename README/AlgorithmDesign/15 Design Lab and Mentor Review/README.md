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

### [1.3. Planner Verification and Workload Evidence](<sections/1. Design and build/1.3. Planner Verification and Workload Evidence.md>)

1. **Check feasibility independently of the optimizer.** Verify assignments, dependency paths and cycle edges from the original records.
2. **Compare exact scores and stress dense inputs.** Check tiny cases exhaustively and measure known optima at larger sizes.
3. **Return an honest resource-limited result.** Reject a matrix beyond its pair cap and report bounds without claiming optimality.

## 2. Teach and review

### [2.1. Algorithm Design Review and Interview Reasoning](<sections/2. Teach and review/2.1. Algorithm Design Review and Interview Reasoning.md>)

1. **Review the claim against the contract.** Refute the first-fit optimum claim with a minimal eligibility pattern.
2. **Measure behavior after verifying objectives.** Compare first-fit and flow on the same dense fixture.
3. **Explain the repair in an interview or review.** Cover assumptions, invariants, counterexamples and trade-offs.

### [2.2. Mentor Assessment and Transfer](<sections/2. Teach and review/2.2. Mentor Assessment and Transfer.md>)

1. **Transfer the method to an unfamiliar spatial workload.** State a contract, reference, invariant and changed requirement.
2. **Evaluate a proposed solution with evidence.** Grade correctness, performance justification and communication separately.
3. **Repeat with text or streaming data.** Explain which part of the reasoning survives a change of domain.

## 3. Overlaps to avoid

### [3.1. Overlaps to avoid](<sections/3. Overlaps to avoid/3.1. Overlaps to avoid.md>)

1. **Route each planner decision to its algorithm.** Find the owner of the dependency, assignment, budget and verification contracts.
2. **Diagnose a change by the evidence it leaves.** Choose a witness check, benchmark or Git investigation for the observed failure.

[Back to Algorithm Design](<../README.md>)
