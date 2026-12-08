# Graph Modeling, Traversal, and Shortest Paths

Model vertices and edges, then derive traversals and path
algorithms from the graph's direction, weights and output
contract. Build on [structures and workload trade-offs](<../02 Data Structures and Workload Tradeoffs/README.md>)
and [state dependencies and reconstruction](<../07 Dynamic Programming and Reconstruction/README.md>).

## 1. Modeling and traversal

### [1.1. Graph Representation and Implicit Neighbors](<sections/1. Modeling and traversal/1.1. Graph Representation and Implicit Neighbors.md>)

1. **Define what a vertex and an edge represent.** Keep directed links, parallel edges and isolated vertices visible in the contract.
2. **Choose storage from the queries and updates.** Compare edge lists, adjacency lists and matrices.
3. **Generate neighbors from a rule.** Enumerate legal moves on a grid without materializing its edges.

### [1.2. Breadth First and Depth First Traversal](<sections/1. Modeling and traversal/1.2. Breadth First and Depth First Traversal.md>)

1. **Expand the frontier in hop order.** Use a queue and mark vertices on discovery.
2. **Follow one branch with an explicit stack.** Preserve neighbor order with a resumable frame.
3. **Recover a shortest path and check the boundary cases.** Follow parents and distinguish the source from unreachable vertices.

### [1.3. Topological Ordering Cycles and Dependency Paths](<sections/1. Modeling and traversal/1.3. Topological Ordering Cycles and Dependency Paths.md>)

1. **Prove the order from finished frames.** Produce a dependency order or the edges of a cycle.
2. **Compute a critical path in dependency order.** Derive earliest starts and recover a controlling chain.
3. **Run a project and validate its cycle evidence.** Check the order, a known project duration and directed cycle witnesses.

## 2. Weighted routes

### [2.1. Relaxation and Dijkstra](<sections/2. Weighted routes/2.1. Relaxation and Dijkstra.md>)

1. **Relax a tentative distance.** Lower an upper bound only when a real route achieves the improved score.
2. **Settle the smallest live candidate.** Justify the nonnegative requirement and skip obsolete heap entries.
3. **Run a route and inspect the chosen edge.** Check zero costs, parallel edges, unreachable targets and rejected negative weights.

### [2.2. Bellman Ford and Negative Cycles](<sections/2. Weighted routes/2.2. Bellman Ford and Negative Cycles.md>)

1. **Bound the number of rounds for finite answers.** Relate repeated relaxation to simple paths.
2. **Find affected targets after the last round.** Propagate unbounded costs only to reachable descendants.
3. **Run a graph with all three outcomes.** Check signed edges, finite and unreachable labels, and negative cycles.

### [2.3. All Pairs Paths and Intermediate Vertices](<sections/2. Weighted routes/2.3. All Pairs Paths and Intermediate Vertices.md>)

1. **Allow one more intermediate vertex at a time.** Derive the Floyd–Warshall state and evaluate it in place.
2. **Classify each pair affected by a cycle.** Distinguish finite, unreachable and unbounded answers per pair.
3. **Run a dense table and test phase order.** Use a route whose result exposes an invalid loop order.

### [2.4. A Star and Heuristic Conditions](<sections/2. Weighted routes/2.4. A Star and Heuristic Conditions.md>)

1. **Choose a lower bound and justify when to stop.** Score candidates by cost so far plus the estimated remainder.
2. **Explain what consistency buys.** Derive adjusted edge costs and trace a reopening.
3. **Run a route that needs reopening.** Compare admissible estimates and expose an overestimate with a small counterexample.

### [2.5. Routing and Dependency Review](<sections/2. Weighted routes/2.5. Routing and Dependency Review.md>)

1. **Write the feasibility and objective checks.** Separate available links, time and the fewer-legs tie policy.
2. **Derive the graph of time-optimal transitions.** Recover a minimum-leg route among minimum-time routes.
3. **Validate actual links independently of route construction.** Recalculate path time, link eligibility and unreachable behavior.

## 3. Overlaps to avoid

### [3.1. Overlaps to avoid](<sections/3. Overlaps to avoid/3.1. Overlaps to avoid.md>)

1. **Route each question to the model that answers it.** Link frontier structures, route objectives, connectivity, flow and Git ancestry.
2. **Compare one route with simultaneous traffic.** Calculate the shortest trip and a capacity bound on the same small network.

[Back to Algorithm Design](<../README.md>)
