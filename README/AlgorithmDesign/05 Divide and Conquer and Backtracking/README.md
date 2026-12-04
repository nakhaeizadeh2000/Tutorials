# Divide and Conquer, Backtracking, and Pruning

Split a problem into independent pieces or explore the choices that
extend a partial solution. Use [the proof and cost foundations](<../01 Problem Modeling Correctness and Cost/README.md>)
to justify what each call does and to count which calls actually run.

## 1. Decomposition

### [1.1. Recursion Trees and Recurrences](<sections/1. Decomposition/1.1. Recursion Trees and Recurrences.md>)

1. **Write a recurrence from calls and local work.** Count output writes in a top-down merge and expand the total by levels.
2. **Check the conditions for the Master theorem.** Solve the balanced case and identify a shrinking rule that calls for direct expansion.
3. **Account for suspended calls.** Compare total invocations, active depth, and scratch storage.

### [1.2. Inversion Counting during Merge](<sections/1. Decomposition/1.2. Inversion Counting during Merge.md>)

1. **Split the pair set.** Explain why each offending pair belongs to exactly one recursive count.
2. **Count crossing pairs in groups.** Use sorted halves to count a suffix at once and justify the strict inequality.
3. **Check duplicates and boundaries.** Compare against a direct oracle and price the cost of returning the pairs themselves.

[Back to Algorithm Design](<../README.md>)
