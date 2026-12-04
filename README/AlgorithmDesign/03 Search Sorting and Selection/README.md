# Search, Sorting, and Selection

Use ordering to rule out candidates and decide how much of a collection you
need to order. The [problem modeling and cost domain](<../01 Problem Modeling Correctness and Cost/README.md>)
provides proof and counting techniques. The [data structures domain](<../02 Data Structures and Workload Tradeoffs/README.md>)
provides the sequence and heap models used here.

## 1. Search and order contracts

### [1.1. Binary Search and Boundary Positions](<sections/1. Search and order contracts/1.1. Binary Search and Boundary Positions.md>)

1. **Define the boundary.** Distinguish the first slot at or above the target from the first slot strictly above it.
2. **Derive the half-open search.** Prove which side each probe can rule out and why the range shrinks.
3. **Use and test the result.** Find duplicates and insertion positions, then handle missing targets and array endpoints.

[Back to Algorithm Design](<../README.md>)
