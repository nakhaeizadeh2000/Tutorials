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

[Back to Algorithm Design](<../README.md>)
