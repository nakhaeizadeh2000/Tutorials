# Production Algorithms under Resource Limits

Choose algorithms that meet a workload's memory, I/O and latency
constraints. Build on [sorting and selection](<../03 Search Sorting and Selection/README.md>)
and [stream summaries](<../13 Randomization Sampling and Streaming Summaries/README.md>).
Survey resource trade-offs, then test the decision under a repeatable workload.

## 1. Data movement and time constraints

### [1.1. External Sorting and K Way Merge](<sections/1. Data movement and time constraints/1.1. External Sorting and K Way Merge.md>)

1. **Spill sorted runs.** Bound the initial batch and preserve the original order of ties.
2. **Merge from the current heads.** Use a heap and cap how many readers are open.
3. **Count rewrite passes and check cleanup.** Compare against an in-memory reference and exercise interruption.

### [1.2. Locality Block Access and Search Indexes](<sections/1. Data movement and time constraints/1.2. Locality Block Access and Search Indexes.md>)

1. **Count transfers separately from comparisons.** Compare adjacent access with scattered probes.
2. **Pack search decisions into pages.** Trace a static clustered index and compare it with a scan.
3. **Include build and maintenance in the crossover.** Solve for the number of repeated lookups that repays the index.

### [1.3. Online Decisions and Cache Policies](<sections/1. Data movement and time constraints/1.3. Online Decisions and Cache Policies.md>)

1. **Fix the cache model before comparing policies.** Specify the legal information and miss cost.
2. **Replay one trace under two policies.** Implement LRU and the offline farthest-future reference.
3. **Interpret the difference as a workload result.** Find why a repeatable pattern makes recency fail.

### [1.4. Parallel Work Span and Merge Costs](<sections/1. Data movement and time constraints/1.4. Parallel Work Span and Merge Costs.md>)

1. **Model operations and dependencies.** Distinguish total work from the longest chain.
2. **Reduce independent chunks.** Compare a serial merge with a tree merge and preserve an associative contract.
3. **Charge data movement and scheduling.** Use overhead and skew to explain when more workers help.

## 2. Evaluate and ship

### [2.1. Reproducible Benchmarks and Crossover Points](<sections/2. Evaluate and ship/2.1. Reproducible Benchmarks and Crossover Points.md>)

1. **Benchmark one operation contract.** Charge index construction when the request needs it and check every result.
2. **Measure independent runs across workloads.** Record elapsed time and process peak resident memory.
3. **Read a crossover within its conditions.** Compare sizes and query distributions without generalizing one run.

### [2.2. Bounded Processing Cancellation and Ordering](<sections/2. Evaluate and ship/2.2. Bounded Processing Cancellation and Ordering.md>)

1. **Define final windows and admission.** Specify event timestamps, late arrivals, duplicates and watermark movement.
2. **Bound unresolved data and stop cooperatively.** Return an explicit partial status and release the source.
3. **Check that reported output is final under the policy.** Exercise late, duplicate, reordered, bounded and cancelled traces.

### [2.3. Safe Substitution and Regression Evidence](<sections/2. Evaluate and ship/2.3. Safe Substitution and Regression Evidence.md>)

1. **Freeze the observable contract.** Include duplicates, misses and the identity of the selected record.
2. **Replay the same input through both paths.** Inspect disagreements and count resources separately.
3. **Keep fallback within its own limit.** Expose when neither implementation can finish within the configured budget.

## 3. Overlaps to avoid

### [3.1. Overlaps to avoid](<sections/3. Overlaps to avoid/3.1. Overlaps to avoid.md>)

1. **Find the owner of the uncertain claim.** Route merge correctness, sketch accuracy and runtime instrumentation to their lessons.
2. **Pick an experiment that isolates a cost.** Distinguish algorithm work from buffering and admitted input.

[Back to Algorithm Design](<../README.md>)
