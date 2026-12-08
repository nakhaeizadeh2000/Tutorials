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

[Back to Algorithm Design](<../README.md>)
