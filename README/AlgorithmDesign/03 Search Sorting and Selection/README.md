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

### [1.2. Binary Search on a Monotone Predicate](<sections/1. Search and order contracts/1.2. Binary Search on a Monotone Predicate.md>)

1. **Find a searchable decision.** Transform the minimum workload cap into a feasibility predicate and prove that relaxing the cap preserves its answer.
2. **Check a cap and recover a plan.** Justify the grouping rule, find the smallest feasible cap, and return a concrete allocation.
3. **Account for the work and assumptions.** Count searches separately from feasibility checks and diagnose a predicate whose answers can switch back.

### [1.3. Comparison Order Stability and Ties](<sections/1. Search and order contracts/1.3. Comparison Order Stability and Ties.md>)

1. **Check the ordering rule.** Use representative pairs and triples to catch inconsistent comparator signs.
2. **State what ties must preserve.** Distinguish input-order stability from an ordering that uses a secondary key.
3. **Move expensive work out of comparisons.** Cache sort keys once and count the extraction work for equivalent outputs.

## 2. Sorting and order statistics

### [2.1. Insertion Merge and Heap Sorting](<sections/2. Sorting and order statistics/2.1. Insertion Merge and Heap Sorting.md>)

1. **Grow a sorted prefix.** Trace insertion sorting and relate the shifts to input order.
2. **Combine sorted runs.** Use stable merging and account for its reusable auxiliary array.
3. **Shrink a heap into an ordered suffix.** Compare all three algorithms on equivalent outputs and diagnose a tie reversal.

### [2.2. Partitioning Quicksort and Quickselect](<sections/2. Sorting and order statistics/2.2. Partitioning Quicksort and Quickselect.md>)

1. **Partition into three regions.** Keep less-than, equal, and greater-than items separate while the unclassified range shrinks.
2. **Follow only the work the result needs.** Sort both outer regions or select one rank, including ranks covered by repeated keys.
3. **Analyze pivot choices.** Count an extreme split and state the distribution assumptions behind expected costs.

### [2.3. Counting Radix Sorting and the Comparison Lower Bound](<sections/2. Sorting and order statistics/2.3. Counting Radix Sorting and the Comparison Lower Bound.md>)

1. **State what the lower bound measures.** Use a decision tree to explain why comparison-only sorting needs enough outcomes to distinguish permutations.
2. **Place records by bounded keys.** Derive counting sort from frequencies and starting positions while preserving ties.
3. **Compose stable digit passes.** Trace least-significant-digit sorting and account for key range, pass count, storage, and representation.

### [2.4. Choosing Full Sort Selection or Top K](<sections/2. Sorting and order statistics/2.4. Choosing Full Sort Selection or Top K.md>)

1. **Ask what order the caller needs.** Compare all ordered records, one rank, and an ordered top-k subset.
2. **Maintain a bounded candidate heap.** Keep the worst retained item at the root and resolve ties across the cutoff.
3. **Choose for real workloads.** Explain when to reuse a sorted snapshot and when one pass with limited retained state is preferable.

## 3. Overlaps to avoid

### [3.1. Overlaps to avoid](<sections/3. Overlaps to avoid/3.1. Overlaps to avoid.md>)

1. **Identify the level of the question.** Route API behavior, heap mechanics, and order proofs to the existing owner lessons.
2. **Recognize a new constraint.** Explain why a recursive decomposition or a dataset larger than memory changes which evidence and tools matter.

[Back to Algorithm Design](<../README.md>)
