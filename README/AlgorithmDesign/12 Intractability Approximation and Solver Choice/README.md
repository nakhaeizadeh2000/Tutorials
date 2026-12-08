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

## 2. Guarantees and practical choices

### [2.1. Approximation Ratios and Counterexamples](<sections/2. Guarantees and practical choices/2.1. Approximation Ratios and Counterexamples.md>)

1. **Find a lower bound from disjoint edges.** Derive the factor-two guarantee for unweighted vertex cover.
2. **Use an example to expose what the proof permits.** Show tightness and a weighted counterexample.
3. **Run a cover and verify its two bounds.** Check feasibility, matching disjointness and the optimum on tiny inputs.

### [2.2. Integer Models Relaxations and Bounds](<sections/2. Guarantees and practical choices/2.2. Integer Models Relaxations and Bounds.md>)

1. **Write the variables, constraints and objective.** Express a binary model and relax it.
2. **Certify a lower bound without solving every instance.** Derive a multiplier certificate for the triangle.
3. **Run a feasible-plan and bound checker.** Verify both bounds and distinguish them from an incumbent.

### [2.3. Exact Approximate and Heuristic Solver Review](<sections/2. Guarantees and practical choices/2.3. Exact Approximate and Heuristic Solver Review.md>)

1. **Compare the evidence each method provides.** Check the same cover with three kinds of guarantee.
2. **Keep the incumbent when the deadline arrives.** Report an objective, certified bound and stopping status.
3. **Run a deterministic cutoff and compare the reports.** Exercise both a feasible incomplete result and a certified optimum.

## 3. Overlaps to avoid

### [3.1. Overlaps to avoid](<sections/3. Overlaps to avoid/3.1. Overlaps to avoid.md>)

1. **Route the missing proof to the right explanation.** Separate search mechanics, reductions and specialized graph models.
2. **Compare certificates for one returned cover.** Contrast matching and relaxation bounds on the same graph.

[Back to Algorithm Design](<../README.md>)
