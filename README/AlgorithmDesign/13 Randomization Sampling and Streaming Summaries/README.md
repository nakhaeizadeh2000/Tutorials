# Randomized Algorithms, Sampling, and Streaming

Reason about random decisions and use bounded summaries when
data cannot all be stored. Build on [expected work](<../01 Problem Modeling Correctness and Cost/sections/2. Analysis and verification/2.2. Worst Case Expected and Amortized Work.md>)
and [hash tables and heaps](<../02 Data Structures and Workload Tradeoffs/README.md>).

## 1. Randomness and sampling

### [1.1. Random Choices Expected Work and Failure Probability](<sections/1. Randomness and sampling/1.1. Random Choices Expected Work and Failure Probability.md>)

1. **Decide which part of the outcome is random.** Separate an exact witness from a bounded probabilistic answer.
2. **Derive the mean and tail from independent trials.** Use match density and independence explicitly.
3. **Replay a search and check its random-index boundary.** Verify seeded behavior and excess-word rejection.

### [1.2. Fisher Yates and Reservoir Sampling](<sections/1. Randomness and sampling/1.2. Fisher Yates and Reservoir Sampling.md>)

1. **Fix one random position at a time.** Derive equal permutation probabilities and count a biased alternative.
2. **Maintain a uniform sample of a growing prefix.** Derive when to replace a reservoir entry.
3. **Play through the choices.** Verify the two algorithms with a controlled random-index source.

## 2. One pass with bounded state

### [2.1. Streaming Contracts and Exact Baselines](<sections/2. One pass with bounded state/2.1. Streaming Contracts and Exact Baselines.md>)

1. **Specify input passage and identity.** Decide whether duplicates count and whether inputs can be replayed.
2. **Build and combine the exact baseline.** Retain counts, merge disjoint partitions, and order the top results.
3. **Measure the cost of the baseline.** Separate event count, key count and reporting cost.

### [2.2. Bloom Filters and Approximate Membership](<sections/2. One pass with bounded state/2.2. Bloom Filters and Approximate Membership.md>)

1. **Read a negative as exclusion.** Derive the membership invariant for insert-only input.
2. **Observe false positives against a set.** Count errors using a packed bit array and fixed hash configuration.
3. **Budget for occupancy and verification.** Use capacity estimates and account for downstream lookups.

### [2.3. Count Min and Heavy Hitter Candidates](<sections/2. One pass with bounded state/2.3. Count Min and Heavy Hitter Candidates.md>)

1. **Estimate the frequency of a supplied key.** Derive the one-sided error for nonnegative increments.
2. **Discover candidates separately.** Use bounded cancellation to retain every key above a strict frequency threshold.
3. **Compare estimates with actual counts.** Check candidate recall, estimate error and an absent colliding key.

### [2.4. HyperLogLog and Distinct Counts](<sections/2. One pass with bounded state/2.4. HyperLogLog and Distinct Counts.md>)

1. **Record rare prefixes within buckets.** Derive how a register encodes evidence of distinct inputs.
2. **Combine compatible sketches.** Use register maxima to preserve the same state as a single pass.
3. **Measure error against an exact set.** Compare two seeds on a stream with repeated keys.

### [2.5. Quantile Sketches and Rank Error](<sections/2. One pass with bounded state/2.5. Quantile Sketches and Rank Error.md>)

1. **Define an error in positions.** Use a rank interval for repeated values and compare it with value error.
2. **Use a bounded sample as a reference summary.** Compare sample quantiles to an exact skewed stream.
3. **Choose between a sample and a quantile sketch.** Relate the error contract to memory and query requirements.

## 3. Overlaps to avoid

### [3.1. Overlaps to avoid](<sections/3. Overlaps to avoid/3.1. Overlaps to avoid.md>)

1. **Route by the requested guarantee.** Choose the owner of exact identity, verified matching, frequency, distinct count or rank.
2. **Separate statistical error from input coverage.** Trace an apparently contradictory pair of streaming answers.

[Back to Algorithm Design](<../README.md>)
