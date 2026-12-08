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

[Back to Algorithm Design](<../README.md>)
