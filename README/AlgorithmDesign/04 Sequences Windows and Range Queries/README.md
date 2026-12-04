# Sequences, Windows, and Range Queries

Reuse information as a range moves and choose a way to summarize ranges
when queries or updates recur. Begin with [correctness and operation counts](<../01 Problem Modeling Correctness and Cost/README.md>).
The [data structure domain](<../02 Data Structures and Workload Tradeoffs/README.md>)
covers deques and maintained summaries. [Search, Sorting, and Selection](<../03 Search Sorting and Selection/README.md>)
introduces boundary search on ordered keys.

## 1. Moving boundaries

### [1.1. Two Pointers and Sliding Windows](<sections/1. Moving boundaries/1.1. Two Pointers and Sliding Windows.md>)

1. **Discard a partner safely.** Derive pointer movement for a sum over two positions in sorted input.
2. **Update a fixed window by its boundary.** Track a running sum across adjacent ranges, including signed input.
3. **Prove when a variable window may shrink.** Find the longest affordable range, then trace a signed-input counterexample.

### [1.2. Monotonic Stacks and Deques](<sections/1. Moving boundaries/1.2. Monotonic Stacks and Deques.md>)

1. **Resolve a waiting position.** Find the next strictly greater value using a stack of unanswered indices.
2. **Maintain live candidates.** Use window expiry and dominance to keep a deque of possible maxima.
3. **Control equality and expiry.** Return the earliest tied maximum and exercise a window whose previous maximum leaves.

## 2. Static and updated ranges

### [2.1. Prefix Sums Difference Arrays and Signed Subarrays](<sections/2. Static and updated ranges/2.1. Prefix Sums Difference Arrays and Signed Subarrays.md>)

1. **Subtract two prefix totals.** Derive a half-open range sum from a shared prefix table.
2. **Record an update at its boundaries.** Apply many range additions and materialize the result in one scan afterward.
3. **Count signed subarrays.** Use prefix frequencies to count all nonempty ranges hitting a target, including repeated prefix totals.

### [2.2. Fenwick Trees and Coordinate Compression](<sections/2. Static and updated ranges/2.2. Fenwick Trees and Coordinate Compression.md>)

1. **Store partial prefix blocks.** Derive which blocks a prefix query reads and which blocks a point update changes.
2. **Encode ranks compactly.** Replace known coordinates with sorted distinct ranks and maintain their frequencies.
3. **State representation limits.** Keep zero-based positions, one-based tree indices, and signed bitwise arithmetic distinct.

### [2.3. Segment Trees and Lazy Range Updates](<sections/2. Static and updated ranges/2.3. Segment Trees and Lazy Range Updates.md>)

1. **Combine interval summaries.** Build a range sum from disjoint covered segments and choose a neutral result.
2. **Defer full-segment updates.** Reflect an update in the stored sum and postpone changes to the children until needed.
3. **Compose pending updates in order.** Distinguish setting then adding from adding then setting and verify a partial query through pending state.

### [2.4. Selecting a Range Query Index](<sections/2. Static and updated ranges/2.4. Selecting a Range Query Index.md>)

1. **Start from the workload.** Compare scanning and precomputed summaries by query width, aggregation rule, update type, and freshness.
2. **Build a static minimum index.** Use two overlapping power-of-two intervals and explain why the same trick does not give a range sum.
3. **Price construction and updates.** Compare operation counts, validate snapshot behavior, and choose a live alternative when necessary.

## 3. Overlaps to avoid

### [3.1. Overlaps to avoid](<sections/3. Overlaps to avoid/3.1. Overlaps to avoid.md>)

1. **Identify the moving boundary.** Route deque mechanics and ordered cutoffs to the existing owner lessons.
2. **Distinguish position from event time.** Explain how a late observation can change a time window after an earlier result was emitted.

[Back to Algorithm Design](<../README.md>)
