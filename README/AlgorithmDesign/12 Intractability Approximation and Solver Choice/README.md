# Intractability, Parameterized Algorithms, and Approximation

Classify exact problems, use structure or small parameters,
and compare the guarantees of approximate and constrained
solutions. Build on [exact search](<../05 Divide and Conquer and Backtracking/README.md>)
and [graph objectives](<../09 Connectivity Spanning Trees Matching and Flow/README.md>).

## 1. Limits of exact computation

### [1.1. Decision Problems Witnesses and Complexity Classes](<sections/1. Limits of exact computation/1.1. Decision Problems Witnesses and Complexity Classes.md>)

1. **State the decision input and certificate.** Distinguish the budget question from the minimum cover.
2. **Measure by encoded input length.** Define P, NP, NP-hard and NP-complete.
3. **Run a certificate checker and a tiny exact reference.** Check witnesses without treating verification as optimization.

### [1.2. Reductions and Restricting the Problem](<sections/1. Limits of exact computation/1.2. Reductions and Restricting the Problem.md>)

1. **Transform the graph and prove both directions.** Reduce clique to a cover budget on the complementary graph.
2. **Explain what the direction lets you conclude.** Distinguish hardness evidence from an exact algorithm on a restriction.
3. **Run a reduction and solve a restricted fixture.** Compare yes and no instances and verify a minimum tree cover.

### [1.3. Parameterized Exact Vertex Cover](<sections/1. Limits of exact computation/1.3. Parameterized Exact Vertex Cover.md>)

1. **Branch on a requirement every cover must meet.** Derive complete branches from one uncovered edge.
2. **Separate graph size from the budget.** Bound the search depth and work using the parameter.
3. **Run a branching witness and check it independently.** Verify successes, exhausted budgets and a large low-budget fixture.

[Back to Algorithm Design](<../README.md>)
