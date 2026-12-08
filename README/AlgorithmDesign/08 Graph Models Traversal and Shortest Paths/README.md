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

[Back to Algorithm Design](<../README.md>)
