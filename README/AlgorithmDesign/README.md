# Algorithm Design track

Learn to turn a request into a precise problem, build a simple reference solution, and defend an algorithm using proofs, counterexamples, and measurements. The track assumes familiarity with JavaScript functions, loops, and arrays. Examples target Node.js 26.14.0 LTS, verified on December 4, 2026.

## Domains in learning order

The approved curriculum is in progress. Follow a linked domain to read its published lessons.

| # | Domain | What you’ll learn |
|---|---|---|
| 01 | [Problem Modeling, Correctness, and Cost](<01 Problem Modeling Correctness and Cost/README.md>) — complete | Specify valid inputs, outputs, and ties. Transform a problem into a simpler one, build a reference solution, and justify correctness and cost. |
| 02 | [Data Structures and Workload Trade-offs](<02 Data Structures and Workload Tradeoffs/README.md>) — complete | Choose structures for a mix of operations. Use a potential function to prove an amortized cost and augment a balanced tree with subtree counts to find the k-th item. |
| 03 | [Search, Sorting, and Selection](<03 Search Sorting and Selection/README.md>) — complete | Derive binary search from a monotone condition and decide when to sort, select one rank, or retain the top k items. |
| 04 | [Sequences, Windows, and Range Queries](<04 Sequences Windows and Range Queries/README.md>) — complete | Derive two-pointer and sliding-window rules. Choose an index based on which ranges are queried and how often the data changes. |
| 05 | [Divide and Conquer, Backtracking, and Pruning](<05 Divide and Conquer and Backtracking/README.md>) | Split problems, analyze recurrences, enumerate choices, and prove when a branch can be discarded. |
| 06 | [Greedy Algorithms and Proofs](<06 Greedy Algorithms and Proofs/README.md>) | Prove when a local choice preserves an optimum. Construct a counterexample when a change to the objective breaks the rule. |
| 07 | [Dynamic Programming and Solution Reconstruction](<07 Dynamic Programming and Reconstruction/README.md>) — complete | Identify what each decision needs to know, derive a recurrence, and recover the actual sequence of choices. |
| 08 | [Graph Modeling, Traversal, and Shortest Paths](<08 Graph Models Traversal and Shortest Paths/README.md>) — complete | Model dependencies and routes, detect cycles, and choose a path algorithm using the graph’s direction and edge weights. |
| 09 | [Connectivity, Spanning Trees, Matching, and Flow](<09 Connectivity Spanning Trees Matching and Flow/README.md>) — complete | Connect a network, assign work, or move resources within capacity limits. Verify the result against the chosen objective. |
| 10 | [String Search and Text Indexing](<10 String Search and Text Indexing/README.md>) — complete | Define what counts as a match, report offsets in the original text, and decide when repeated queries justify building an index. |
| 11 | [Arithmetic Algorithms and Computational Geometry](<11 Algorithmic Arithmetic and Geometry/README.md>) — complete | Design integer and geometric algorithms that handle precision, ties, collinear points, and other boundary cases. |
| 12 | [Intractability, Parameterized Algorithms, and Approximation](<12 Intractability Approximation and Solver Choice/README.md>) — complete | Use reductions to understand difficulty, exploit small parameters for exact solutions, and evaluate approximation guarantees. |
| 13 | [Randomized Algorithms, Sampling, and Streaming](<13 Randomization Sampling and Streaming Summaries/README.md>) — complete | Reason about random choices. Under a memory budget, sample fairly or estimate membership, counts, and quantiles with stated error guarantees. |
| 14 | [Production Algorithms under Resource Limits](<14 Production Algorithms under Resource Limits/README.md>) — complete | Compare alternatives under memory, I/O, latency, and parallelism constraints. Measure where one becomes preferable as the workload changes. |
| 15 | [Algorithm Design Capstone and Mentor Review](<15 Design Lab and Mentor Review/README.md>) — in progress | Build a dependency and worker-assignment planner, defend the design, and review another solution using proofs, counterexamples, and measurements. |

## Design exercises

Some prompts leave the choice of technique to you. After domains 06 and 07, for example, you’ll receive the same list of jobs twice. Each job has a start time, a finish time, and a value. First choose compatible jobs to maximize the **number of jobs**. Then choose compatible jobs to maximize **total value**. Give a small input where the objectives favor different schedules, defend your choice of algorithm for each, and check both results against exhaustive search on small inputs.

Earlier exercises introduce problem transformation through a daily workload limit. You’ll turn “What is the smallest workable limit?” into “Can these jobs fit under this limit?” and explain why a feasible plan stays feasible as the limit rises. Later, you’ll compare exact and approximate vertex cover on a large graph where only a few vertices may be selected.

[Detailed curriculum and revision history](<LOG.md>) · [Back to Tutorials](<../../README.md>)
