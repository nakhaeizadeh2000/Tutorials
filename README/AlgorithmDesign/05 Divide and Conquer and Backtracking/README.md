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

### [1.3. Meet in the Middle](<sections/1. Decomposition/1.3. Meet in the Middle.md>)

1. **Turn subset search into a join.** Split positions, enumerate half choices, and find a complement.
2. **Preserve a witness.** Decode original positions and decide when counts or extra constraints require more state.
3. **Count enumerations and retained entries.** Compare against full search and state the assumptions behind the time model.

## 2. Exact search

### [2.1. Backtracking State Choices and Undo](<sections/2. Exact search/2.1. Backtracking State Choices and Undo.md>)

1. **Specify a valid prefix.** Maintain assignments and used identifiers as two views of the same state.
2. **Prove the search covers every assignment.** Trace one dead end and follow any valid solution through the available branches.
3. **Restore and snapshot.** Undo all local changes before a sibling starts and preserve completed witnesses.

### [2.2. Sound Pruning and Branch and Bound](<sections/2. Exact search/2.2. Sound Pruning and Branch and Bound.md>)

1. **Justify each skipped branch.** Distinguish an infeasible prefix from one that cannot improve the incumbent.
2. **Derive and challenge an upper bound.** Relax capacity and exhibit a plausible packing estimate that discards the optimum.
3. **Account for search and bounds together.** Explain why a constant-time check can still leave exponentially many visits.

### [2.3. Search Cost and Output Size](<sections/2. Exact search/2.3. Search Cost and Output Size.md>)

1. **Translate suspended recursive calls into frames.** Resume each parent's candidate loop in the same order.
2. **Expose the search budget and status.** Count visits and checks separately and test a limit reached exactly at completion.
3. **Include the size of the result.** Price each witness, retained output and the separately bounded candidate loop.

## 3. Overlaps to avoid

### [3.1. Overlaps to avoid](<sections/3. Overlaps to avoid/3.1. Overlaps to avoid.md>)

1. **Route proof, stack mechanics, and pruning.** Find the existing explanation for each question.
2. **Distinguish repeated state from distinct output.** Identify when two prefixes share completions and construct a counterexample to an incomplete state key.

[Back to Algorithm Design](<../README.md>)
