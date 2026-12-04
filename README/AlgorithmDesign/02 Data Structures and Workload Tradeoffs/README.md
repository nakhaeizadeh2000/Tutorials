# Data Structures and Workload Trade-offs

Choose structures by the operations a workload needs and the properties each
operation must preserve. Before starting, work through the cost and correctness
examples in [Problem Modeling, Correctness, and Cost](<../01 Problem Modeling Correctness and Cost/README.md>).

## 1. Sequences and associative lookup

### [1.1. Arrays Dynamic Growth and Linked Lists](<sections/1. Sequences and associative lookup/1.1. Arrays Dynamic Growth and Linked Lists.md>)

1. **Compare indexed access and relinking.** Explain how a known node changes insertion cost and why finding the node can dominate.
2. **Trace array growth.** Keep size distinct from capacity, preserve existing values through a resize, and count moved elements.
3. **Choose from an operation mix.** Compare frequent indexing, append, and insertion after an existing cursor.

[Back to Algorithm Design](<../README.md>)
