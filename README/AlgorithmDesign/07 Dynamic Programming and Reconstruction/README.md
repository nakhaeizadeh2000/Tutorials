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

[Back to Algorithm Design](<../README.md>)
