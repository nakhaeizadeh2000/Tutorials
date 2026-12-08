# Connectivity, Spanning Trees, Matching, and Flow

Decide whether a network needs connectivity, links that
span its sites, assignments, or transport through limited
capacity. Build on [graph representation and traversal](<../08 Graph Models Traversal and Shortest Paths/README.md>)
and [greedy proofs](<../06 Greedy Algorithms and Proofs/README.md>).

## 1. Connectivity and spanning structures

### [1.1. Disjoint Set Union](<sections/1. Connectivity and spanning structures/1.1. Disjoint Set Union.md>)

1. **Represent each component by a root.** Maintain disjoint sets during undirected edge insertions.
2. **Attach by size and shorten lookups.** Preserve the partition while bounding tree growth and compressing paths.
3. **Run a sequence of cable installations.** Check repeated unions, component size and why deletion needs more information.

### [1.2. Strongly Connected Components and Condensation](<sections/1. Connectivity and spanning structures/1.2. Strongly Connected Components and Condensation.md>)

1. **Collapse mutual reachability into groups.** Explain why contracting the groups produces a DAG.
2. **Use finish order to isolate the next component.** Justify the direction and start order of both traversals.
3. **Run both passes and build the condensed graph.** Check group labels, isolated vertices and duplicate suppression.

### [1.3. Bridges and Articulation Points](<sections/1. Connectivity and spanning structures/1.3. Bridges and Articulation Points.md>)

1. **Track whether a DFS subtree has another exit.** Derive low-link values and the edge-removal test.
2. **Use a different boundary for vertex removal.** Explain equality and the separate root rule.
3. **Run a graph with parallel edges and two root cases.** Keep edge identity and compare against isolated failure scenarios.

### [1.4. Minimum Spanning Forests and Cut Properties](<sections/1. Connectivity and spanning structures/1.4. Minimum Spanning Forests and Cut Properties.md>)

1. **Prove when a cheap crossing edge is safe.** Use an exchange that keeps previously accepted links.
2. **Grow many trees or grow one tree at a time.** Derive Kruskal and Prim from their candidate cuts.
3. **Run a disconnected example and verify its forest.** Check edge ties, isolated vertices, acyclicity and total cost.

## 2. Allocation and capacity

### [2.1. Residual Networks Maximum Flow and Minimum Cut](<sections/2. Allocation and capacity/2.1. Residual Networks Maximum Flow and Minimum Cut.md>)

1. **Allow both sending and undoing flow.** Trace separate forward and reverse residual records.
2. **Use reachability to certify the best result.** Show why the final cut capacity matches a feasible flow.
3. **Run a case that cancels an earlier edge.** Verify conservation, capacities, edge identity and the final cut.

### [2.2. Bipartite Matching and Assignment](<sections/2. Allocation and capacity/2.2. Bipartite Matching and Assignment.md>)

1. **Model exclusive pairs with unit capacities.** Recover a maximum matching from an augmenting network.
2. **Assign costs to the residual adjustments.** Use negative reverse costs to reassign earlier choices.
3. **Run a costed instance with a reassignment.** Check cardinality, exclusivity, eligibility and total cost.

### [2.3. Selecting the Graph Objective](<sections/2. Allocation and capacity/2.3. Selecting the Graph Objective.md>)

1. **Give each edge field a unit and a role.** Separate travel time, installation cost and capacity.
2. **Solve all three questions on the fixture.** Compare shortest route, spanning forest and maximum flow on the same links.
3. **Review a design by checking its witness.** Match feasibility and optimality evidence to the requested objective.

## 3. Overlaps to avoid

### [3.1. Overlaps to avoid](<sections/3. Overlaps to avoid/3.1. Overlaps to avoid.md>)

1. **Route the design to its proof and constraint model.** Link path, exchange, capacity and solver decisions to their owners.
2. **Check whether the assignment can be split by time.** Use a shared capacity constraint to expose an invalid decomposition.

[Back to Algorithm Design](<../README.md>)
