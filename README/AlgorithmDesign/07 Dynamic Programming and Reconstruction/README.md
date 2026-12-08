# Dynamic Programming and Solution Reconstruction

Describe the information a subproblem needs, evaluate its dependencies in
order, and recover decisions that realize the computed result. Build on
[proof and cost](<../01 Problem Modeling Correctness and Cost/README.md>),
[decomposition and exact search](<../05 Divide and Conquer and Backtracking/README.md>),
and [greedy proofs and counterexamples](<../06 Greedy Algorithms and Proofs/README.md>).

## 1. State and evaluation order

### [1.1. Subproblems State and Recurrence](<sections/1. State and evaluation order/1.1. Subproblems State and Recurrence.md>)

1. **Describe exactly what a state answers.** Reduce a route with one- or two-position advances to optimal prefix costs.
2. **Derive the recurrence and its proof.** Compare all valid final moves and evaluate the dependencies in index order.
3. **Count states and transitions.** Compare repeated calls with evaluating each distinct landing once.

### [1.2. Memoization Tabulation and State Compression](<sections/1. State and evaluation order/1.2. Memoization Tabulation and State Compression.md>)

1. **Represent each state correctly.** Keep zero, computed unreachability and lack of an evaluated value distinct.
2. **Choose what to compute and retain.** Compare request-driven memoization, a full table and the rolling predecessors.
3. **Test a state overwrite.** Identify the old dependency lost by updating the loop variables too early.

### [1.3. Weighted Interval Scheduling and Reconstruction](<sections/1. State and evaluation order/1.3. Weighted Interval Scheduling and Reconstruction.md>)

1. **Find the compatible prefix.** Reuse upper-bound search and keep touching endpoints eligible.
2. **Compare two exhaustive cases per prefix.** Derive take and skip values and explain why each can reuse an earlier optimum.
3. **Recover a deterministic schedule.** Walk the decisions backward, keep ties consistent, and compare the value with an independent oracle.

## 2. Problem families and limits

### [2.1. Knapsack and Pseudopolynomial Cost](<sections/2. Problem families and limits/2.1. Knapsack and Pseudopolynomial Cost.md>)

1. **Derive the two supply contracts.** Explain why each take decision reads either the previous row or the current row.
2. **Preserve the row dependency under compression.** Trace downward and upward loops through a one-item counterexample.
3. **Account for the encoded input.** Relate capacity-table size to the numeric capacity and to its binary length.

### [2.2. Sequence Alignment and Edit Distance](<sections/2. Problem families and limits/2.2. Sequence Alignment and Edit Distance.md>)

1. **Define the operations and the two prefixes.** Derive insertion, deletion and diagonal transitions from alignment columns.
2. **Trace a minimum-cost witness.** Walk backward with explicit move costs and a deterministic tie policy.
3. **Run and replay the edit script.** Check distance, complete source consumption and the reconstructed target.

### [2.3. Subset States and Bitmasks](<sections/2. Problem families and limits/2.3. Subset States and Bitmasks.md>)

1. **Find the information the next worker needs.** Merge histories with the same set of used jobs.
2. **Derive the cheapest prefix and its parent.** Evaluate masks in dependency order and recover one minimum-cost assignment.
3. **Run a bounded assignment table.** Check impossible inputs and separate bit-width from storage limits.

### [2.4. Tree States and Postorder Evaluation](<sections/2. Problem families and limits/2.4. Tree States and Postorder Evaluation.md>)

1. **Pass the parent's constraint through the state.** Derive take and skip scores from independent child subtrees.
2. **Compute child scores before parent scores.** Use a reverse scan when parents precede their children.
3. **Walk the decisions forward to recover the set.** Propagate the parent choice and verify an optimum on a small tree.

### [2.5. State Review and Optimization Lab](<sections/2. Problem families and limits/2.5. State Review and Optimization Lab.md>)

1. **Choose an algorithm for each objective.** Revisit the common bookings under a count, value, and slot-limit contract.
2. **Repair the memoization key against an oracle.** Expose the history collision and add the budget to the state.
3. **Compress across budgets after checking the recurrence.** Preserve both dependency rows and account for witness retention.

## 3. Overlaps to avoid

### [3.1. Overlaps to avoid](<sections/3. Overlaps to avoid/3.1. Overlaps to avoid.md>)

1. **Find the lesson that owns the decision.** Route state design, recursion, graph algorithms and text representation to their explanations.
2. **Change the dependencies or change the input units.** Diagnose what changed in a route and an editing example.

[Back to Algorithm Design](<../README.md>)
