# Data Structures and Workload Trade-offs

Choose structures by the operations a workload needs and the properties each
operation must preserve. Before starting, work through the cost and correctness
examples in [Problem Modeling, Correctness, and Cost](<../01 Problem Modeling Correctness and Cost/README.md>).

## 1. Sequences and associative lookup

### [1.1. Arrays Dynamic Growth and Linked Lists](<sections/1. Sequences and associative lookup/1.1. Arrays Dynamic Growth and Linked Lists.md>)

1. **Compare indexed access and relinking.** Explain how a known node changes insertion cost and why finding the node can dominate.
2. **Trace array growth.** Keep size distinct from capacity, preserve existing values through a resize, and count moved elements.
3. **Choose from an operation mix.** Compare frequent indexing, append, and insertion after an existing cursor.

### [1.2. Stacks Queues and Ring Buffer Deques](<sections/1. Sequences and associative lookup/1.2. Stacks Queues and Ring Buffer Deques.md>)

1. **Choose which end to use.** Match stack, queue, and deque operations to the order the caller needs.
2. **Maintain a circular layout.** Use head, tail, and size to implement both ends and preserve logical order during growth.
3. **Test transitions.** Exercise a full wrapped buffer, a resize, a complete drain, and reuse.

### [1.3. Hash Tables Maps and Sets](<sections/1. Sequences and associative lookup/1.3. Hash Tables Maps and Sets.md>)

1. **Trace probing.** Follow a collision through occupied slots, a deletion marker and a never-used slot.
2. **Preserve lookup after deletion.** Find, update, and reinsert keys without breaking a probe sequence.
3. **Use native collections with a defined equality policy.** Decide whether the workload requires membership or associated values and state the actual language guarantee.

### [1.4. Potential Functions and Amortized Cost](<sections/1. Sequences and associative lookup/1.4. Potential Functions and Amortized Cost.md>)

1. **Define credit using state.** Derive a potential from a growing array's size and capacity.
2. **Check both transitions.** Calculate the amortized cost of ordinary writes and growth, then recover the sequence bound.
3. **Review the assumptions.** Diagnose an insufficient potential and explain why changing the operation mix needs a new proof.

## 2. Ordered structures

### [2.1. Binary Trees Search Trees and Balance](<sections/2. Ordered structures/2.1. Binary Trees Search Trees and Balance.md>)

1. **Derive paths and traversal order.** Use the search-tree ordering rule to find, insert, remove, and visit keys.
2. **Connect height to work.** Explain why sorted insertion can make a chain and why the AVL condition rules that chain out.
3. **Trace a rotation.** Preserve the middle subtree and verify order and height before and after the change.

### [2.2. Binary Heaps and Priority Queues](<sections/2. Ordered structures/2.2. Binary Heaps and Priority Queues.md>)

1. **Keep the best item at the root.** Use a complete tree and a comparator to derive the heap invariant.
2. **Restore order along one path.** Implement insert and remove operations and preserve a specified tie order.
3. **Build from a batch.** Repair subtrees from the bottom up and derive the linear bound from the number of nodes at each possible height.

### [2.3. Choosing a Structure from an Operation Mix](<sections/2. Ordered structures/2.3. Choosing a Structure from an Operation Mix.md>)

1. **Name the reads and writes.** Separate arrival-order history, membership, and ordered successor queries.
2. **Compare equivalent behavior.** Count baseline scans and index operations and show when a snapshot stops reflecting current data.
3. **Defend a workload decision.** Account for retained copies, update frequency, and the evidence needed to justify maintaining an index.

### [2.4. Augmenting a Balanced Tree](<sections/2. Ordered structures/2.4. Augmenting a Balanced Tree.md>)

1. **Store a subtree summary.** Define the size invariant and refresh it through insertions, deletions, and rotations.
2. **Select by rank.** Use the left subtree size to choose a branch and adjust the requested rank.
3. **Check both metadata and results.** Compare an AVL tree with a sorted reference and diagnose a stale size that leaves keys in order.

## 3. Overlaps to avoid

### [3.1. Overlaps to avoid](<sections/3. Overlaps to avoid/3.1. Overlaps to avoid.md>)

1. **Identify the unit of a query.** Distinguish membership, ordered rank, a positional aggregate, and a connectivity question using small examples.
2. **Follow the right cost model.** Determine whether a change touches one key, an interval summary, or a component relation.

[Back to Algorithm Design](<../README.md>)
