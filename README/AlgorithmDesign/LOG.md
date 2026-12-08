# Algorithm Design track log

## [2026-12-02 13:20] Session 1 — Propose the Algorithm Design curriculum
- Status: PARTIAL
- Context read: Complete PROMPT.md, AGENTS.md, root README.md, .tutorial/WORKFLOW.md,
  .tutorial/QUALITY.md and the tutorial skill. Read the JavaScript track and
  Fundamentals indexes, JavaScript calibration leaves and relevant neighboring
  coverage. Algorithm Design has no track log, index or lessons in the current
  checkout, and the root README lists it as Planned.
- Plan: Phase: PROPOSAL. Curriculum revision 1 follows below in execution order.
- Approval: pending; curriculum revision 1.
- Done: Researched and recorded revision 1 with prerequisites, 15 ordered
  domains, 107 planned lessons, stage assessments and a shared capstone.
- Decisions: Use Node.js 26.14.0 LTS and dependency-free JavaScript examples by
  default. Keep mathematical analysis tied to observable design choices.
  The source map and canonical lesson links follow the curriculum.
- Files touched: README/AlgorithmDesign/LOG.md.
- Links fixed / added: Added internal source links to 13 existing benchmark or
  prerequisite pages in the proposal log.
- Verification: Verified the Node.js archive SHA-256 against the official
  manifest and ran one passing `node:test` smoke test on v26.14.0 Linux x64.
  The test checked stable nonmutating sorting and segmentation of a decomposed
  grapheme. A Python check validated 15 ordered domains, 44 ordered sections,
  107 ordered leaves, a final Overlaps to avoid leaf in each domain, and all 13
  local links. Git checks verified only this proposal log changed and the root
  entry still reads Planned. Lesson examples and benchmarks will be verified
  during implementation.
- Next steps: Await user approval of curriculum revision 1. After approval,
  open an execution session, publish the initial indexes and proceed from
  01/1.1 through 15/3.1 in order.

### Curriculum revision 1

**Track goal.** Given a new problem, state the allowed inputs and required output,
build a simple reference solution, identify useful structure, and justify the
chosen algorithm with a correctness argument and evidence for the actual
workload. An algorithm choice may change when the update rate, memory budget,
input order or acceptable error changes.

**Audience and baseline.** Readers should be able to write JavaScript functions,
loops and basic array operations and run an ES module from the command line.
Use plain JavaScript ES modules, small synthetic fixtures and Node.js 26.14.0
LTS as the initial execution baseline, verified on Linux x64 on 2026-12-02.
Use the published ECMAScript 2026 specification for relevant language semantics
and check each runtime-sensitive API against the pinned Node build. Core labs
use built-in modules, with no package installation. Use pseudocode explicitly
for algorithm variants or proofs where executable code would distract. The
first domain provides the discrete mathematics and proof vocabulary needed
throughout. TypeScript, frameworks and prior university mathematics are optional.

**Learning outcomes and assessment**

| Level | Observable assessment |
| --- | --- |
| Junior | Write a contract and a counted reference scan. Explain the result on empty inputs and duplicate keys, then state why the loop terminates. |
| Mid | Implement a collection-backed or sorted search solution. Reproduce a seeded boundary bug and retain the smallest failing case as a regression. |
| Senior | Defend a greedy, dynamic-programming or graph solution using its assumptions and proof. Include recovery of an actual solution and independently verify it. |
| Master | Build the work planner from domain 15. Compare alternatives when eligibility, constraints or the input size changes and preserve deterministic tie behavior. |
| Expert | Explain where the proposed design runs out of time, space or accuracy. Report measured workload crossovers and identify what evidence could overturn the decision. |
| Mentor | Review a flawed design, select an input that exposes its assumption, and explain how a learner can derive the repair and independently check it. |

**Scope boundaries.** The track owns algorithm selection, data-structure
invariants, proofs, workload analysis and representative implementations.
Existing JavaScript lessons own syntax, language APIs, numeric semantics and
benchmark tooling. IT Vocabulary supplies quick definitions. Git owns revision
commands and diagnostic workflows. Production examples remain self-contained
and cover algorithm contracts and resource behavior. Database administration,
distributed coordination, cryptographic algorithms, comprehensive numerical
analysis, specialist solver implementation and competitive-programming puzzle
catalogs are outside the proposed scope.

After approval, the first unit creates the track index and registers it in the
root README. The ordered domains and sections below use stable unit identifiers
of the form domain number plus section and leaf number, for example 01/1.1.
Each numbered item is one teaching leaf and is verified and committed with its
affected indexes. Every domain ends with a linked Overlaps to avoid leaf. Every
leaf has numbered Common confusion, Performance note and Mentor note sections,
then Cross-links where needed.

#### 01. Problem Modeling Correctness and Cost

First establish the contract, the evidence for correctness and the cost model.
Builds on basic JavaScript. Provides proof, testing and analysis vocabulary for
the entire track.

**1. From request to executable contract**

- 1.1. Inputs Outputs Constraints and Ties — specify valid instances, equality,
  empty cases, required output and tie policy with a small ranking example.
- 1.2. Brute Force Baselines and Oracles — enumerate feasible pairs, count the
  work and build a reference against which to check optimized solutions.
- 1.3. Invariants Termination and Induction — derive and trace a loop invariant,
  prove progress, and use induction on a small recursively defined result.

**2. Analysis and verification**

- 2.1. Time Space and Asymptotic Bounds — derive O, Ω and Θ bounds, name the
  counted operation and input parameters, and account for output and stack space.
  Motivate sums and logarithms with counts from real loops.
- 2.2. Worst Case Expected and Amortized Work — separate the three guarantees,
  introduce simple expectation and an aggregate argument, and count a mixed
  operation sequence.
- 2.3. Boundary Property and Differential Tests — compare with a trusted
  reference on exhaustive tiny inputs and seeded larger cases. Preserve a minimal
  counterexample and distinguish observed evidence from a proof.
- 2.4. Contract and Cost Review — diagnose a fast implementation that violates
  the tie contract. Evaluate the corrected implementation with comparison counts.

**3. Overlaps to avoid**

- 3.1. Overlaps to avoid — route vocabulary, JavaScript execution and assertion
  APIs to their owners. Keep algorithm contracts, proof and cost models here.

#### 02. Data Structures and Workload Tradeoffs

Select a structure by operation mix and maintained invariants. Builds on 01.
Establishes the queue, heap and maps that later domains use.

**1. Sequences and associative lookup**

- 1.1. Arrays Dynamic Growth and Linked Lists — compare indexed access,
  relocation and insertion with and without a node reference. Trace resizing.
- 1.2. Stacks Queues and Ring Buffer Deques — implement a queue with explicit
  head, tail and size. Test wraparound, draining and resizing.
- 1.3. Hash Tables Maps and Sets — trace collisions, probing, deletion and load
  factor in a teaching table. Use native collections with their actual API
  guarantees and a stated equality policy.

**2. Ordered structures**

- 2.1. Binary Trees Search Trees and Balance — trace traversals, insert/remove
  and height dependence. Work through an AVL rotation and its invariant.
- 2.2. Binary Heaps and Priority Queues — implement a comparator-driven
  priority queue, prove the heap invariant and count bottom-up heap construction.
- 2.3. Choosing a Structure from an Operation Mix — compare append-heavy,
  membership-heavy and ordered-query workloads. Include copying and memory costs.

**3. Overlaps to avoid**

- 3.1. Overlaps to avoid — link JavaScript collection semantics, range aggregates
  in 04 and disjoint-set structures in 09. Keep general structure selection here.

#### 03. Search Sorting and Selection

Exploit order and return only the required amount of output. Builds on 01–02.
Keeps search and sorting correctness distinct from any built-in implementation.

**1. Search and order contracts**

- 1.1. Binary Search and Boundary Positions — derive the half-open invariant,
  lower and upper bounds, and the behavior with duplicates and missing targets.
- 1.2. Binary Search on a Monotone Predicate — find the first feasible capacity,
  account for predicate cost and expose false monotonicity on a concrete input.
- 1.3. Comparison Order Stability and Ties — test comparator laws and stability
  with duplicate-key records. Explain the cost of computing expensive sort keys.

**2. Sorting and order statistics**

- 2.1. Insertion Merge and Heap Sorting — compare three structures of work on
  nearly sorted and irregular inputs. Trace stable merging and memory use.
- 2.2. Partitioning Quicksort and Quickselect — trace three-way partitioning,
  randomized pivots and poor splits. Relate output rank and ties to the contract.
- 2.3. Counting Radix Sorting and the Comparison Lower Bound — explain the
  comparison decision tree and when bounded integer keys permit different costs.
- 2.4. Choosing Full Sort Selection or Top K — compare exact alternatives on
  dense ties, repeated queries and single-pass input with an output-size budget.

**3. Overlaps to avoid**

- 3.1. Overlaps to avoid — link JavaScript sort semantics, heap implementation
  in 02, recurrence analysis in 05 and external merge in 14.

#### 04. Sequences Windows and Range Queries

Choose state based on how an interval moves and which updates the workload
permits. Builds on 01–03 and supplies range models for later geometry.

**1. Moving boundaries**

- 1.1. Two Pointers and Sliding Windows — derive the movement rule for sorted
  pair search and fixed or variable windows. Show why negative values can invalidate
  a sum-based shrink rule.
- 1.2. Monotonic Stacks and Deques — use a maintained order to answer next
  greater element and sliding maximum questions. Explain expiration and equalities.

**2. Static and updated ranges**

- 2.1. Prefix Sums Difference Arrays and Signed Subarrays — derive half-open
  sum queries, offline range additions and exact subarray count via prefix
  frequencies when values may be negative.
- 2.2. Fenwick Trees and Coordinate Compression — design point updates and prefix
  queries, preserve rank order and state index-width and arithmetic limits.
- 2.3. Segment Trees and Lazy Range Updates — derive the combine operation and
  neutral value. Trace a range update with pending tags and verify composition.
- 2.4. Selecting a Range Query Index — compare scanning, prefix data, a sparse
  table for static minima and update-friendly trees against the actual query mix.

**3. Overlaps to avoid**

- 3.1. Overlaps to avoid — link deque operations to 02, predicate search to 03
  and stream time and lateness to 14.

#### 05. Divide and Conquer and Backtracking

Identify independent subproblems and search partially built solutions. Builds
on 01 and reuses the merge example from 03 to generalize recursive cost.

**1. Decomposition**

- 1.1. Recursion Trees and Recurrences — derive the recurrence and stack debt,
  solve it by expansion and explain when a Master theorem case applies.
- 1.2. Inversion Counting during Merge — count crossing pairs without visiting
  each pair. Derive when a tie qualifies as an inversion and test duplicates.
- 1.3. Meet in the Middle — enumerate and join half-size state sets to find
  a subset with a target total. Explain the time saved and memory spent.

**2. Exact search**

- 2.1. Backtracking State Choices and Undo — enumerate constrained assignments,
  prove completeness and test that each branch restores shared state.
- 2.2. Sound Pruning and Branch and Bound — compare feasibility pruning with
  objective bounds. Demonstrate a bound that accidentally removes the optimum.
- 2.3. Search Cost and Output Size — compare recursion and an explicit stack.
  Make search counters and an incomplete-result status visible under a budget.

**3. Overlaps to avoid**

- 3.1. Overlaps to avoid — link elementary induction to 01, reused states to 07
  and complexity-based solver selection to 12.

#### 06. Greedy Algorithms and Proofs

Justify irrevocable local choices and find the smallest case that breaks a
plausible rule. Builds on 01 and sorting in 03.

**1. Why a choice is safe**

- 1.1. Interval Scheduling and the Exchange Argument — derive earliest finish,
  specify touching endpoints and swap an optimal first choice constructively.
- 1.2. Staying Ahead and Optimal Merge Patterns — compare proof forms using an
  ordered matching example and heap-based file merging or Huffman code lengths.
- 1.3. Greedy Failure and Constrained Choices — find counterexamples for
  largest-coin change and highest-value interval selection. Test assumptions
  independently and recognize where weighted cases need broader state.

**2. Overlaps to avoid**

- 2.1. Overlaps to avoid — link weighted scheduling to 07, spanning tree cut
  arguments to 09 and approximation guarantees to 12.

#### 07. Dynamic Programming and Reconstruction

Model the information future decisions need, evaluate each reachable state
and recover a witness. Builds on 01, 03 and 05. Uses counterexamples from 06.

**1. State and evaluation order**

- 1.1. Subproblems State and Recurrence — derive base cases and transitions
  from an acyclic decision process. Count states and work per state.
- 1.2. Memoization Tabulation and State Compression — handle unreachable
  states, choose an evaluation order and demonstrate a rolling-state overwrite.
- 1.3. Weighted Interval Scheduling and Reconstruction — link boundary search
  to predecessor selection and return a valid chosen set with deterministic ties.

**2. Problem families and limits**

- 2.1. Knapsack and Pseudopolynomial Cost — distinguish 0/1 from unbounded
  variants, explain loop direction and account for encoded input length.
- 2.2. Sequence Alignment and Edit Distance — derive the table from edits and
  reconstruct an edit script. Discuss space reduction and the cost of a witness.
- 2.3. Subset States and Bitmasks — derive the state key for a small assignment
  problem and explain exponential memory and JavaScript bit-width limits.
- 2.4. Tree States and Postorder Evaluation — derive include and exclude states
  for a weighted tree and recover a valid result on a hand-checkable example.
- 2.5. State Review and Optimization Lab — repair a memoization key that loses
  history and compare against exhaustive search before reducing memory.

**3. Overlaps to avoid**

- 3.1. Overlaps to avoid — link basic recursion to 05, concrete graph path
  algorithms to 08 and text tokenization to 10.

#### 08. Graph Models Traversal and Shortest Paths

Choose a representation, define reachability or path cost, and return a useful
path or diagnosis. Builds on 01–03 and uses state-order reasoning from 07.

**1. Modeling and traversal**

- 1.1. Graph Representation and Implicit Neighbors — choose edge list,
  adjacency list or matrix for a workload. Specify direction, duplicate edges
  and isolated vertices.
- 1.2. Breadth First and Depth First Traversal — trace frontier or traversal
  stack, choose when to mark visits and recover an unweighted shortest path.
- 1.3. Topological Ordering Cycles and Dependency Paths — return a valid
  dependency order or cycle evidence. Use the order to evaluate a path on a
  directed acyclic graph, including a critical-path example.

**2. Weighted routes**

- 2.1. Relaxation and Dijkstra — use nonnegative edges, handle stale priority
  entries and reconstruct a path. Test a graph where the weight assumption fails.
- 2.2. Bellman Ford and Negative Cycles — detect reachable negative cycles,
  distinguish unreachable vertices and explain when a finite answer exists.
- 2.3. All Pairs Paths and Intermediate Vertices — derive Floyd–Warshall
  updates and compare the dense baseline to repeated single-source searches.
- 2.4. A Star and Heuristic Conditions — use admissible and consistent
  heuristics on a one-target route. Identify when a state must reopen.
- 2.5. Routing and Dependency Review — diagnose a wrong weight model or time
  tie. Check path weights, accepted edges and unreachable behavior independently.

**3. Overlaps to avoid**

- 3.1. Overlaps to avoid — link queue and heap mechanics to 02, connectivity
  and capacity questions to 09, and Git commands to their existing track.

#### 09. Connectivity Spanning Trees Matching and Flow

Distinguish linking, assigning and transporting from shortest paths. Builds
on 02, exchange reasoning from 06 and graph representation from 08.

**1. Connectivity and spanning structures**

- 1.1. Disjoint Set Union — implement union by size and path compression for
  incremental connectivity. State the performance bound and why deletion differs.
- 1.2. Strongly Connected Components and Condensation — find mutually reachable
  groups and produce an acyclic component graph for dependency analysis.
- 1.3. Bridges and Articulation Points — trace low-link reasoning for failure
  points in undirected graphs. Test parallel edges and the traversal root.
- 1.4. Minimum Spanning Forests and Cut Properties — derive Kruskal and Prim
  on a weighted graph with ties and disconnected components. Validate a forest.

**2. Allocation and capacity**

- 2.1. Residual Networks Maximum Flow and Minimum Cut — implement an
  augmenting-path example, exercise reverse edges, and check a cut certificate.
- 2.2. Bipartite Matching and Assignment — recover a maximum matching with
  augmentations. Distinguish cardinality from total cost and model a small
  costed assignment using min-cost flow.
- 2.3. Selecting the Graph Objective — compare shortest path, spanning forest
  and flow on the same small network. Identify the exact question each answers.

**3. Overlaps to avoid**

- 3.1. Overlaps to avoid — link routing to 08, generic greedy proofs to 06
  and solver trade-offs for richer constraints to 12.

#### 10. String Search and Text Indexing

Choose the unit of comparison and decide whether to scan or preprocess.
Builds on 02–04 and uses edit distance by reference to 07.

**1. One or several patterns**

- 1.1. Text Units Normalization and Offsets — specify byte, code unit,
  code point or grapheme semantics. Explain original offsets after normalization.
- 1.2. Exact Matching and Prefix Functions — compare a direct scan with the
  Knuth–Morris–Pratt invariant. Preserve overlapping hits across chunk boundaries.
- 1.3. Rolling Hashes and Verified Matches — demonstrate collisions deliberately
  and verify matches when the contract requires exact answers.

**2. Repeated queries**

- 2.1. Tries and Multi Pattern Search — compare prefix lookup and Aho–Corasick
  failure links. Count reported matches as part of the workload.
- 2.2. Suffix Arrays and Substring Queries — build and query a small suffix
  index, interpret longest common prefixes and explain when build cost pays off.

**3. Overlaps to avoid**

- 3.1. Overlaps to avoid — link JavaScript string APIs and regular expressions
  to JavaScript, edit distance to 07 and probabilistic summaries to 13.

#### 11. Algorithmic Arithmetic and Geometry

Make the numeric representation part of the proof. Builds on 01, 03 and 04.
Introduces only the arithmetic and geometry needed for representative problems.

**1. Integer computation**

- 1.1. GCD Modular Arithmetic and Repeated Squaring — use Euclid's invariant
  and exponent bits. State remainder and inverse conditions and test exactness.
- 1.2. Sieves Prime Queries and Bit Representations — choose trial division
  or a sieve by workload. Treat bit width, packed storage and preprocessing costs
  as explicit assumptions.

**2. Geometry and sweeps**

- 2.1. Orientation Segment Intersection and Boundaries — derive the orientation
  sign and specify endpoint and collinearity behavior. Show a near-zero
  floating-point failure and use exact arithmetic for bounded integer inputs.
- 2.2. Convex Hull and Degenerate Inputs — build a monotone-chain hull with
  a stated policy for collinear points, duplicates and inputs of size zero to two.
- 2.3. Sweep Line and Event Ordering — compute interval union or overlap using
  sorted events. Explain how equal-coordinate ordering changes the result.

**3. Overlaps to avoid**

- 3.1. Overlaps to avoid — link language numeric semantics to JavaScript,
  range indexing to 04 and scheduling objectives to 06.

#### 12. Intractability Approximation and Solver Choice

Recognize hard problems and describe the guarantees of a tractable plan.
Builds on 05–07 and 09. Formalizes reductions and introduces solver modeling
on small checkable examples.

**1. Limits of exact computation**

- 1.1. Decision Problems Witnesses and Complexity Classes — distinguish P,
  NP, NP-hard and NP-complete. State input encoding and what a certificate proves.
- 1.2. Reductions and Restricting the Problem — construct a reduction with
  both directions, then identify a restriction that permits an exact algorithm.

**2. Guarantees and practical choices**

- 2.1. Approximation Ratios and Counterexamples — derive the vertex cover
  guarantee from a maximal matching, comparing solutions to a small exact oracle.
- 2.2. Integer Models Relaxations and Bounds — formulate a small integer
  optimization problem, reason about its linear relaxation and distinguish an
  incumbent from a certified bound.
- 2.3. Exact Approximate and Heuristic Solver Review — compare bounded exact
  search, a guaranteed approximation and a heuristic. Report feasibility,
  objective, bound or gap, and status under a time budget.

**3. Overlaps to avoid**

- 3.1. Overlaps to avoid — link pruning mechanics to 05, pseudopolynomial
  examples to 07 and specialized matching and flow models to 09.

#### 13. Randomization Sampling and Streaming Summaries

Deliver a resource-bounded answer with a contract about randomness or error.
Builds on expected-cost reasoning in 01 and hash tables and heaps in 02.

**1. Randomness and sampling**

- 1.1. Random Choices Expected Work and Failure Probability — compare exact
  output with random runtime and probabilistic output. Use replayable seeds and
  discuss independence and tails beyond the mean.
- 1.2. Fisher Yates and Reservoir Sampling — derive a uniform shuffle and a
  one-pass sample of unknown stream length. Diagnose a biased alternative.

**2. One pass with bounded state**

- 2.1. Streaming Contracts and Exact Baselines — define passes, retained state,
  event multiplicity and merge rules. Benchmark exact counts and top k as baselines
  before choosing what to approximate.
- 2.2. Bloom Filters and Approximate Membership — observe false positives
  against an exact set. State capacity, hash and update assumptions.
- 2.3. Count Min and Heavy Hitter Candidates — compare frequency estimates to
  exact counts. Pair the point-query sketch with explicit candidate discovery.
- 2.4. HyperLogLog and Distinct Counts — explain register updates, compatible
  merges and observed error against an exact set on seeded inputs.
- 2.5. Quantile Sketches and Rank Error — distinguish rank error from value
  error using a skewed stream. Evaluate a bounded summary against exact ranks.

**3. Overlaps to avoid**

- 3.1. Overlaps to avoid — link exact hash identity to 02, verified string
  matching to 10 and stream timing and bounded execution to 14.

#### 14. Production Algorithms under Resource Limits

Adapt an algorithm to data size, latency and failure constraints, then verify the
decision with a reproducible workload. Builds on 02–04 and 13.

**1. Data movement and time constraints**

- 1.1. External Sorting and K Way Merge — spill sorted runs, merge with a
  bounded fan-in and account for read/write passes, tie stability and temp space.
- 1.2. Locality Block Access and Search Indexes — compare contiguous scans,
  random access and a block-oriented B-tree model. Account for the crossover
  between index creation, updates and query savings.
- 1.3. Online Decisions and Cache Policies — contrast LRU and an offline
  optimum on a trace, state an input model and explain why later knowledge matters.
- 1.4. Parallel Work Span and Merge Costs — design a partitioned reduction,
  model the critical path and compare merge, copying and scheduling overhead.

**2. Evaluate and ship**

- 2.1. Reproducible Benchmarks and Crossover Points — compare equivalent
  outputs across input sizes and distributions. Record time, peak memory,
  operating conditions and uncertainty.
- 2.2. Bounded Processing Cancellation and Ordering — choose the algorithm's
  treatment of late, duplicate and out-of-order data. Exercise explicit limits
  and document the contract for cancellation or incomplete output.
- 2.3. Safe Substitution and Regression Evidence — replace an implementation
  behind a fixed contract using replay, differential tests and observed resource
  counters. Preserve a small fallback with documented capacity limits.

**3. Overlaps to avoid**

- 3.1. Overlaps to avoid — link merge mechanics to 03, sketch error to 13 and
  Node diagnostic tooling to JavaScript. Keep workload algorithm decisions here.

#### 15. Design Lab and Mentor Review

Bring the earlier tools together on a problem with several valid designs.
Builds on 01–14, with a staged local service-work planner as the integrated
assessment.

**1. Design and build**

- 1.1. Planner Contract and Exhaustive Reference — model jobs, prerequisites,
  durations and skill eligibility. Build a tiny exact oracle for a single
  scheduling window and tests for cycles, infeasibility and equal priorities.
- 1.2. Planner Algorithms and Changing Requirements — produce a deterministic
  dependency plan and critical path. For a fixed snapshot of ready jobs, model
  worker assignment with matching, and explain what changes when costs or
  cross-window constraints are added. Separate local assignment optimality
  from any claim about overall schedule optimality.
- 1.3. Planner Verification and Workload Evidence — compare small cases against
  the reference, independently verify each result, stress dense eligibility,
  measure cost, and document a bounded result policy for a larger workload.

**2. Teach and review**

- 2.1. Algorithm Design Review and Interview Reasoning — defend the design using
  assumptions, invariants, counterexamples and a measured trade-off. Review a
  flawed alternative and supply a teaching prompt and expected reasoning.
- 2.2. Mentor Assessment and Transfer — apply the selection method to an
  unfamiliar text, stream or spatial workload. Write a feedback rubric that
  distinguishes broken correctness, unsupported cost and local polish.

**3. Overlaps to avoid**

- 3.1. Overlaps to avoid — map each planner decision to its canonical algorithm
  leaf. Link Git workflow and JavaScript tooling without requiring app frameworks.

### Canonical lessons and editorial calibration

- Algorithm Design owns the progression from contracts and proof to algorithm
  design, implementation and evaluation. Use the existing introduction to terms
  as onboarding. [IT Vocabulary on algorithms and invariants](<../ITVocabulary/09 Programming Design and Architecture Language/sections/1. Reasoning about programs/1.1. Algorithms data structures complexity and invariants.md>)
- Use the fundamentals index's progression from mental model to practice. Follow
  the engine lesson's use of observable distinctions, the holes lesson's paired
  examples and the promise lesson's step-by-step failure tracing. Validate all
  runtime claims independently and write the causal explanation in connected
  prose. [JavaScript index](<../JavaScript/README.md>), [Fundamentals index](<../JavaScript/01 Fundamentals and Mental Model/README.md>), [Engines and hosts](<../JavaScript/01 Fundamentals and Mental Model/sections/1. What JavaScript is/1.2. Engines runtimes and hosts V8 SpiderMonkey JavaScriptCore Node Deno Bun.md>), [Holes and undefined](<../JavaScript/08 Arrays/sections/2. Holes sparsity and length/2.1. Holes vs undefined sparse arrays and empty slots.md>), [Promise chains and errors](<../JavaScript/13 Async Event Loop and Promises/sections/3. Promises core/3.2. Chaining then catch finally and error propagation.md>)
- Domains 02–04 own algorithmic operation mixes, data-structure invariants and
  proof of ordering. Refer to JavaScript for native collection semantics.
  [Map operations](<../JavaScript/09 Collections Map Set and Weak References/sections/1. Map deep dive/1.2. Map operations lookup mutation and Object vs Map trade offs.md>), [Array sorting and comparators](<../JavaScript/08 Arrays/sections/5. Transforming ordering and typed preview/5.2. Reducing and sorting reduce reduceRight sort stability and compareFn.md>)
- Domain 08 may model ancestry as a graph. Git owns selection of revisions
  and interpretation of its own commands.
  [Revision expressions and merge bases](<../Git/07 History Investigation and Regression Diagnosis/sections/1. Selecting history/1.1. Revision expressions ancestry and merge bases.md>)
- Domains 10–11 use string units and number representations to make algorithm
  contracts precise. Link the language mechanics.
  [String units and graphemes](<../JavaScript/11 Strings and Regular Expressions/sections/1. String model/1.2. Indexing length and iteration code units vs code points vs graphemes.md>), [Safe integers and BigInt](<../JavaScript/12 Numbers Dates Math and Temporal/sections/1. Number model/1.2. Safe integers BigInt boundary epsilon and precision.md>)
- Domains 01 and 14 own test oracles and workload comparisons. Link the API and
  instrument mechanics while separately validating any empirical claim.
  [Node test runner](<../JavaScript/20 Testing and Tooling Essentials/sections/2. Node test runner and assertions/2.1. node test runner describe it test hooks filtering and test flags.md>), [Microbenchmark traps](<../JavaScript/19 Performance and JIT Mindset/sections/3. Measuring performance correctly/3.2. Microbenchmark traps warmup dead code and variance.md>)

### Proposal source map

The entries below record evidence used to choose coverage and sequence. Refine
them by section during authorship, execute the examples, and pin relevant platform
versions or source revisions when teaching an implementation-specific claim.

| Scope | Consulted evidence and contribution | Applicability and checks |
| --- | --- | --- |
| Baseline | [Node release](https://nodejs.org/en/blog/release/v26.14.0), [release index](https://nodejs.org/dist/index.json), [Node test API](https://nodejs.org/api/test.html) and [ECMA-262 17th edition](https://262.ecma-international.org/17.0/index.html#sec-sortindexedproperties) | Node 26.14.0 LTS was released 2026-11-30. Published ECMA-262 defines stable sorting with a consistent comparator. A local smoke test checked stable `toSorted`, the unchanged original array, grapheme segmentation and `node:test` on the pinned build. |
| Track breadth | [roadmap.sh coverage map](https://roadmap.sh/pdfs/roadmaps/datastructures-and-algorithms.pdf), [MIT 6.006](https://www.ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-notes/), [Erickson's Algorithms](https://jeffe.cs.illinois.edu/teaching/algorithms/) and [MIT 6.854](https://courses.csail.mit.edu/6.854/21/course_materials.html) | The roadmap surfaces common data structures and exercise patterns. MIT and Erickson supply progression and proof coverage, including cases the roadmap treats briefly. The course dates and examples do not establish JavaScript runtime behavior. |
| 01–02 contracts, verification and structures | [MIT 6.006 introductory units](https://www.ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-notes/), [Cornell test-oracle lecture](https://www.cs.cornell.edu/courses/cs5150/2026sp/lecture/lec17-slides-fuzzing%202.pdf#page=17) and [fast-check teaching note](https://fast-check.dev/docs/introduction/why-property-based/) | Inform the interface-vs-implementation distinction, separate cost cases and independent checks. fast-check's accessible documentation was a preview, used for the idea of seeded replay. The lab baseline uses Node's built-in assertions. |
| 03 search and sorting | [Bloch's JDK binary search postmortem](https://research.google/blog/extra-extra-read-all-about-it-nearly-all-binary-searches-and-mergesorts-are-broken/?m=1&v=0), [duplicate-search discussion](https://stackoverflow.com/questions/35147784/first-and-last-occurrence-for-binary-search-in-c) and [V8's sorting article](https://v8.dev/blog/array-sort) | The 2006 postmortem motivates boundary arithmetic. The C discussion exposes ambiguous first/last-match contracts. Derive and check the JS boundary invariant independently. V8's 2018 article supplies historical engineering context and ECMA-262 supplies the portable contract. |
| 04 ranges | [Fenwick lesson](https://cp-algorithms.com/data_structures/fenwick.html) and [MIT 6.854 range-search materials](https://ocw.mit.edu/courses/6-854j-advanced-algorithms-fall-2005/pages/lecture-notes/) | The specialist lesson gives concrete index conventions and update/query distinctions. Translate index and bit operations with explicit JavaScript bounds, then compare against direct scans. |
| 05–07 design paradigms | [Erickson's chapter index](https://jeffe.cs.illinois.edu/teaching/algorithms/), [MIT 6.006 recursive and DP notes](https://www.ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-notes/) and [knapsack teaching note](https://cp-algorithms.com/dynamic_programming/knapsack.html) | The text and course motivate the separate proof and state models. The knapsack note exposes why loop direction matters after compression. Verify with a one-item counterexample and an exhaustive oracle. |
| 08 paths and dependencies | [MIT 6.006 graph notes](https://www.ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-notes/), [original A* paper](https://ai.stanford.edu/~nilsson/OnlinePubs-Nils/PublishedPapers/astar.pdf) and [authors' correction](https://cse.sc.edu/~mgv/csce580sp15/astarHNR1972.pdf), plus [Git commit-graph design](https://git-scm.com/docs/commit-graph.html) | Use the correction to distinguish admissibility from when a closed state can stay closed. Git supplies a real reachability pruning example with explicit generation-number assumptions. |
| 09 graph optimization | [Erickson's graph and flow chapters](https://jeffe.cs.illinois.edu/teaching/algorithms/), [MIT flow notes](https://courses.csail.mit.edu/6.854/16/Notes/n8-flow_computation.html), [bridge teaching note](https://cp-algorithms.com/graph/bridge-searching.html) and [OR-Tools assignment model](https://developers.google.com/optimization/flow/assignment_min_cost_flow) | Compare cut and flow certificates, test the parallel-edge case, and model weighted assignment with explicit capacities. The OR-Tools example contributes modeling ideas and supplies no required dependency or portable performance guarantee. |
| 10 text | Unicode 17 [normalization](https://www.unicode.org/reports/tr15/tr15-57.html) and [segmentation](https://www.unicode.org/reports/tr29/tr29-47.html), [prefix-function lesson](https://cp-algorithms.com/string/prefix-function.html) and [suffix-array lesson](https://cp-algorithms.com/string/suffix-array.html) | The pinned Node binary reported ICU 78.3 and Unicode 17.0. Use the Unicode sources for text contracts and the specialist lessons for algorithm progression. Check offsets, overlap, and preprocessing cost in the actual examples. |
| 11 arithmetic and geometry | [Repeated squaring lesson](https://cp-algorithms.com/algebra/binary-exp.html), [convex hull lesson](https://cp-algorithms.com/geometry/convex-hull.html) and [Shewchuk's robust predicates](https://www.cs.cmu.edu/~quake/robust.html) | Count multiplications separately from their bit cost. The hull example motivates collinearity policy. The original geometry work explains sign error near degeneracy and motivates exact integer test fixtures. |
| 12 hardness and approximation | [MIT 6.046J reductions and approximation notes](https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/pages/lecture-notes/) and [MIT 6.854 optimization material](https://courses.csail.mit.edu/6.854/21/course_materials.html) | Distinguish reductions, approximation ratios and bounds from relaxations. Check worked certificates with small exhaustive baselines. |
| 13 bounded summaries | [Vitter's reservoir sampling paper](https://ittc.ku.edu/~jsv/Papers/Vit85.Reservoir.pdf), [Bloom's membership paper](https://courses.cs.washington.edu/courses/csep521/21wi/readings/bloom_cacm.pdf), [original Count-Min paper](https://www.cs.ox.ac.uk/people/graham.cormode/pubs/papers/cm-full.pdf), [Google HyperLogLog case study](https://research.google/pubs/hyperloglog-in-practice-algorithmic-engineering-of-a-state-of-the-art-cardinality-estimation-algorithm/) and [Karnin–Lang–Liberty quantiles](https://arxiv.org/abs/1603.05346) | These sources have different update models and error definitions. Preserve those distinctions and compare empirical error with each stated guarantee. Reproduce sample and small summary behavior with seeded fixtures. |
| 14–15 production and integration | [MIT 6.854 external-memory and parallel materials](https://courses.csail.mit.edu/6.854/21/course_materials.html), [PostgreSQL sort implementation](https://doxygen.postgresql.org/tuplesort_8c_source.html), [SQLite query planning](https://www2.sqlite.org/queryplanner.html) and [OR-Tools assignment model](https://developers.google.com/optimization/flow/assignment_min_cost_flow) | PostgreSQL's development snapshot illustrates bounded runs and buffered merging, and identifies the k-way merge change as PostgreSQL 15. SQLite illustrates workload-sensitive indexing. The planner design uses a matching model on fixed snapshots and evaluates whole-plan behavior separately. |

The browser could not retrieve versioned Node test API or Princeton string
chapter URLs. The Node API page identified itself as 26.14.0, and the pinned
binary confirmed the relevant execution. Accessible Unicode and specialist
materials supplied text-algorithm coverage. The interactive roadmap's text
view omitted topic details, so the linked PDF supplied the actual coverage map.

**Evidence still to collect during authorship.** Preprocessing break-even points,
latency, memory ceilings and empirical error distributions depend on fixtures
and hardware. No thresholds are prescribed. Verify signed array windows, bit
width, parallel edges, text offsets after normalization, graph unreachable
states and deterministic ties with specific fixtures. The capstone must state
which objective is optimized at each step and keep its small exact reference
within a finite tractable input range.

## [2026-12-02 13:32] Session 2 — Record the revised track outline

- Status: PARTIAL
- Context read: Complete Session 1, root index, tutorial skill and shared workflow, plus the revised domain list and design notes in chat.
- Plan: Phase: PROPOSAL. Record revision 2 as amendments to revision 1 and publish the requested domain outline in the track index.
- Approval: The user requested the domains and notes in the track section before lesson 1. This authorizes the outline and its navigation. Lesson authorship awaits curriculum approval.
- Done: Recorded all 15 domains and design exercise notes in the track overview and reconciled the detailed proposal as revision 2.
- Decisions: The user's index request brings forward the index unit in the original proposal.
- Files touched: README.md, README/AlgorithmDesign/README.md and README/AlgorithmDesign/LOG.md.
- Links fixed / added: Root category 5 links to the outline, which links to the curriculum history and back to the root.
- Verification: Validated all 15 ordered rows and their learning notes, the 107 original units plus three additions, and local navigation from the root, outline and log. Verified the prior session is intact and the track contains only its index and log.
- Next steps: Await approval of curriculum revision 2 for lesson authorship. After approval, begin 01/1.1.

### Curriculum revision 2

Read the ordered unit list in revision 1 with the following amendments. The [track overview](<README.md>) supplies the revised domain names, order and learner-facing notes.

- **01/1.1 and 03/1.2** introduce problem transformation using minimum daily workload. Derive a feasibility question in 01 and later prove monotonicity, account for the cost of each check, and recover a feasible allocation in 03.
- **02/1.4, Potential Functions and Amortized Cost**, follows the sequence and hash-table lessons. Use the accumulated potential to bound the total cost of updates to a growing array.
- **02/2.4, Augmenting a Balanced Tree**, follows structure selection. Maintain subtree sizes during updates and rotations, and use them to select the k-th item.
- **06/1.3 and 07/2.5** use the same interval fixtures in open-ended design exercises. Ask for the largest compatible set and then the highest-value set. Require a distinguishing input, a correctness argument and a comparison with an exhaustive small-instance reference.
- **12/1.3, Parameterized Exact Vertex Cover**, follows reductions. Branch on the endpoints of an uncovered edge, track the remaining budget k, and justify a runtime exponential in k and polynomial in graph size. Reuse the same problem in the approximation lesson.
- **15/2.2** asks learners to transfer those design skills to an unfamiliar workload and explain the evidence behind their algorithm choice.

Revision 2 adds three units to the prior 107, for 110 planned lessons in 15 domains. The first teaching unit is 01/1.1. The published track outline fulfills the advance index request.

## [2026-12-04 19:48] Session 3 — Implement the approved Algorithm Design curriculum

- Status: PARTIAL
- Context read: Complete shared tutorial policy, workflow and quality guide, the root and Algorithm Design indexes, and both prior Algorithm Design log sessions. Git and disk show the committed outline and log as the only files in the track. Editorial calibration uses the JavaScript Fundamentals index, Engines and hosts, Holes and undefined, and Promise chains and errors referenced above. Use the paired observations and explicit causal tracing in those lessons to make boundary cases teachable.
- Plan: Phase: EXECUTION. Implement all 110 units in curriculum revision 2, using the ordered revision 1 list with every revision 2 amendment above. Begin at 01/1.1 and finish at 15/3.1. Publish each domain and leaf through its ancestor indexes as it lands, verify and commit each lesson individually, then verify the full scope and close this session.
- Approval: Approved in chat on 2026-12-04. The user wrote, “Yes, I approve revision 2 for all 110 Algorithm Design lessons. Start with 01/1.1 and continue through the full curriculum.”
- Done: Domain 01 complete (eight lessons). Domain 02 complete (nine lessons). Domain 03 complete (eight lessons). Domain 04 complete (seven lessons). Domain 05 complete (seven lessons). Domain 06 complete (four lessons). Domain 07 state and evaluation order complete (three lessons), and 07/2.1 complete. Total verified lessons: 47 of 110. Individual evidence follows below.
- Decisions: Carry forward the approved Node.js 26.14.0 LTS baseline and the published outline. Preserve all closed entries. The user asked on 2026-12-05 to commit the current lesson if finished and stop before starting the next one.
- Files touched: README/AlgorithmDesign/LOG.md, root README.md, track README.md, domain 01–07 indexes, all lessons in domains 01–06, and 07/1.1–1.3 and 07/2.1.
- Links fixed / added: Root marks the track in progress. The track links completed domains 01–06 and in-progress domain 07. Each domain index links the lessons published there. See per-unit links below.
- Verification: Git HEAD, index, working tree and the on-disk track inventory agreed with the recovery record. Counted 107 original units plus three additions. Verified each published lesson and its navigation as recorded below.
- Next steps: Work paused at the user's request after 07/2.1. On a new request to resume, begin with 07/2.2 Sequence Alignment and Edit Distance. The remaining 63 lessons are within the previously approved revision 2 curriculum.

### Execution evidence

#### 01/1.1 Inputs Outputs Constraints and Ties

- Research and overlap: [MIT 6.006 recitation](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/c6d8f06c6f11e3342633dec85498f551_MIT6_006S20_r01.pdf#page=1) (2020) distinguishes allowed answers from the procedure producing them. [SQLite's ORDER BY contract](https://www.sqlite.org/lang_select.html#orderby), consulted 2026-12-04, supplies an example of leaving tied rows unordered. [The Split Array Largest Sum exercise](https://leetcode.com/problems/split-array-largest-sum/) supplies a neighboring model with exactly k groups and a scalar output. This lesson uses at most two days and a new fixture for checking feasibility. Retain vocabulary and sparse-array details in their existing owner lessons. Follow the JavaScript holes lesson's paired cases by changing only tie order to isolate the policy.
- Verification: Official Windows x64 Node 26.14.0 executable matched the release manifest SHA-256, using the [release record](https://nodejs.org/en/blog/release/v26.14.0). Extracted and ran the exact ranking example on that build, observed winner Zoe and five passing assertions, and confirmed the intentional `>=` mutation failed with actual Ada and expected Zoe. Ran three independent checks of the workload allocation fixtures. Inspected promise coverage and the ordered, substantive required sections. Validated all local links on the four affected published pages and ran `git diff --check`.

#### 01/1.2 Brute Force Baselines and Oracles

- Research and overlap: [McKeeman's original differential-testing account](https://www.cs.tufts.edu/comp/150FP/archive/bill-mckeeman/DifferentailTesting.pdf#page=2) (1998) explains comparisons between implementations and false positives from acceptable variation. [Spataro's teaching note](https://davidespataro.dev/chapters/two-sum/) distinguishes a witness from a Boolean and identifies repeated values at different positions. [The duplicate two-sum question](https://stackoverflow.com/questions/39629880/two-sum-with-duplicates) surfaced the single-position reuse misconception, verified locally with one and two identical prices. The Regehr preprint was inaccessible through the search tool, so the open McKeeman paper supplies the relevant comparative evidence. The JavaScript strict assertions leaf supplies the benchmark for directly observable failures. This lesson builds a reference and exercises output policy; IT Vocabulary owns generic test-signal terminology and JavaScript owns assertions.
- Files and links: Added 01/1.2 and its domain index promises. The lesson links 01/1.1, the JavaScript strict assertions lesson and IT Vocabulary's test-oracle context.
- Verification: Extracted the published script and ran it on Node 26.14.0 Windows x64. All nine top-level assertions passed, including absence, repeated values, six exhaustive checks for four entries, and the intentional rejection of a different valid-sum pair by the exact oracle. Compared stdout with the displayed output. Inspected the derivation, boundary behavior and required numbered sections. Validated all domain-index and lesson links and ran `git diff --check`.

#### 01/1.3 Invariants Termination and Induction

- Research and overlap: [Cornell's loop-invariant lecture](https://courses.cis.cornell.edu/courses/cs2110/2025fa/lectures/lec04/) (fall 2025) uses a moving processed-prefix boundary to derive a loop guard. [Dafny's termination tutorial](https://dafny.org/dafny/OnlineTutorial/Termination), consulted 2026-12-04, checks strict decrease and boundedness. The original signed-ledger example applies those ideas to early success and exhaustion. IT Vocabulary owns the introductory search definition. JavaScript's Recursion stacks and tail-call reality leaf supplies a model for exposing one failure through a small edit; stack and engine mechanics remain there.
- Files and links: Added 01/1.3 and its promises in the domain index. Linked the baseline lesson, the vocabulary introduction to invariants, and JavaScript recursion mechanics.
- Verification: Extracted and ran the example on Node 26.14.0 Windows x64. Seven assertions passed and stdout matched the lesson. The tested off-by-one change failed as intended with `null !== 2`. Checked the proof through the two exit paths, the induction step and bounded counts, and the order and substance of required sections. Validated all local links in the domain index and lesson and ran `git diff --check`.

#### 01/2.1 Time Space and Asymptotic Bounds

- Research and overlap: [MIT 6.006, Recitation 1](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/c6d8f06c6f11e3342633dec85498f551_MIT6_006S20_r01.pdf#page=3) (2020) defines asymptotic bounds and the word-cost model. [UC Irvine's analysis notes](https://ics.uci.edu/~kazuhak/notes/ics-46/topic-analysis/en-US/) model counting chosen operations before simplifying a formula. Readers can use the existing vocabulary lesson for terms. The JavaScript Microbenchmark traps leaf helped calibrate the separation of algorithm counts from runtime measurements. This unit proves concrete bounds and distinguishes input dimensions, retained output and stack use.
- Files and links: Added 01/2.1 and the analysis section in the domain index. Linked the proof of prefix accumulation, the exact pair-count derivation and the JavaScript measurement lesson.
- Verification: Extracted and ran the published example on Node 26.14.0 Windows x64. Eighteen assertions passed, covering integer halving around a power of two, exact row order, bounds for each streamed row and count. Checked the stdout, inequalities, output cost and working-storage argument, required numbered sections and local links. Ran `git diff --check`; there was no timing or memory benchmark.

#### 01/2.2 Worst Case Expected and Amortized Work

- Research and overlap: [MIT 6.046J Lecture 5](https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/13e2c7d165259712327af0af312a068e_MIT6_046JS15_lec05.pdf#page=1) (2015) anchors the aggregate method. The [average versus amortized discussion](https://stackoverflow.com/questions/62963013/average-case-analysis-vs-amortized-analysis) surfaced confusion about what is averaged. Distinguish input probabilities from a bound over any legal history using new scan and batch fixtures. The JavaScript core mutating methods leaf provides a model for traces and retains ownership of native array API behavior. The simulated model claims only counted record writes, not V8 timings.
- Files and links: Added 01/2.2 and its three promises. Linked prior bounds and JavaScript array mutation.
- Verification: Ran the extracted program on Node 26.14.0 Windows x64. Five assertions passed, covering uniform-placement expectation, the full mixed-operation trace, exactly-once deliveries and total writes. Compared all four output lines, inspected the per-call and sequence guarantees, checked required headings and local links, and ran `git diff --check`. The sink is a local simulation.

#### 01/2.3 Boundary Property and Differential Tests

- Research and overlap: [McKeeman's differential-testing paper](https://www.cs.tufts.edu/comp/150FP/archive/bill-mckeeman/DifferentailTesting.pdf#page=5) (1998) covers reducing test cases. [Zeller and Hildebrandt](https://www.st.cs.uni-saarland.de/publications/files/zeller-tse-2002.pdf) (2002) define minimality under removal. The introductory [fast-check preview](https://fast-check.dev/docs/introduction/why-property-based/), consulted 2026-12-04, informs replay and reduction without a fast-check dependency. Reuse 01/1.2 for exact oracle conditions and 01/1.3 for the signed ledger contract, and use JavaScript's Node test runner lesson for case organization and observed outcomes.
- Files and links: Added 01/2.3 and its promises. Linked the existing ledger, oracle and test runner lessons.
- Verification: Extracted and ran the exact script on Node 26.14.0 Windows x64. Checked five hand-derived boundary cases against both algorithms, compared 484 exhaustive tiny instances and 200 generated larger instances, and tested the append property where applicable. Observed the intentional clamped-balance error, preserved the reduced array with target 5, and checked that every single deletion removes that specific failure. Verified the expected stdout, required sections and changed links, and ran `git diff --check`.

#### 01/2.4 Contract and Cost Review

- Research and overlap: [MPI 5.0 MINLOC/MAXLOC](https://www.mpi-forum.org/docs/mpi-5.0/mpi50-report/node135.htm) specifies maximum-with-location and establishes the production analogue for preserving a tie key. [Dean and Ghemawat's original MapReduce description](https://www.usenix.org/legacy/event/osdi04/tech/full_papers/dean/dean_html/) (2004), §4.3, supplies evidence for the communication trade-off of local representatives. The JavaScript Reducing and sorting leaf provides calibration for adjacent ordering cases and retains ownership of language APIs. This unit applies the earlier ranking contract to unordered partition results and leaves parallel timing analysis for 14.
- Files and links: Added 01/2.4 and its promises, linking prior contract and testing lessons and the JavaScript ordering API owner.
- Verification: Ran the extracted script on Node 26.14.0 Windows x64. Five assertions passed, covering score-only order dependence, corrected choice after reordering, empty input, and primary, secondary and summary counts. Observed wrong D versus correct A and compared the reported counts with the analytical argument. Validated required sections, promises and local links, and ran `git diff --check`. The process is a local simulation; no parallel performance claim was tested.

#### 01/3.1 Overlaps to avoid

- Research and overlap: The [Node 26.14.0 module documentation](https://nodejs.org/api/esm.html#enabling) confirms the explicit `.mjs` marker. The release-specific assertion URL was inaccessible; the [Node assertion documentation](https://nodejs.org/api/assert.html#strict-assertion-mode) identified the same version and corroborates the meaning of strict comparisons. MIT 6.006 Recitation 1 supports the separate correctness and cost questions. Calibrated against the JavaScript Fundamentals boundaries and execution lessons. Use the existing vocabulary, array representation, runtime, assertion and timing owners directly.
- Files and links: Added 01/3.1 as the final domain leaf and marked domain 01 complete in the track index. Its diagnosis routes use existing local lessons rather than forward links.
- Verification: The leaf contains worked reasoning. Ran three independent Node 26.14.0 Windows x64 assertions for the cumulative trace, the different first matching change and the missing sparse slot. Confirmed all eight approved lesson files are indexed and contain substantive numbered required sections. Checked all 49 local links across the eight leaves and three ancestor indexes and ran `git diff --check`.

#### 02/1.1 Arrays Dynamic Growth and Linked Lists

- Research and overlap: [MIT 6.006, Data Structures](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/79a07dc1cb47d76dae2ffedc701e3d2b_MIT6_006S20_lec2.pdf#page=3) (2020) defines sequence costs with references and positions. [Morin's ArrayStack](https://opendatastructures.org/ods-java/2_1_ArrayStack_Fast_Stack_O.html) and [singly linked list](https://opendatastructures.org/ods-java/3_1_SLList_Singly_Linked_Li.html), consulted 2026-12-04, make the size/capacity and access/link distinctions concrete. [V8's own elements-kinds account](https://v8.dev/blog/elements-kinds) supports keeping implementation-specific array layouts outside the portable model. The JavaScript Length invariants leaf models contrasting logical array states and retains ownership of native array index and length semantics.
- Files and links: Started domain 02 with its index and 02/1.1, and linked it in the track index. Linked the amortized-work and JavaScript array-length owners from the lesson.
- Verification: Extracted and ran the exact example on Node 26.14.0 Windows x64. Eight assertions passed, covering zero size, reserved-slot bounds, exact capacity and moved-slot traces, and preservation of the original successor node. Compared stdout, inspected the geometric bound and required sections, checked all local links on changed published pages, and ran `git diff --check`.

#### 02/1.2 Stacks Queues and Ring Buffer Deques

- Research and overlap: [Morin's ArrayQueue](https://opendatastructures.org/ods-java/2_3_ArrayQueue_Array_Based_.html) and [ArrayDeque](https://opendatastructures.org/ods-java/2_4_ArrayDeque_Fast_Deque_O.html) establish the circular index model. The [Rust 1.100.1 VecDeque docs](https://doc.rust-lang.org/std/collections/struct.VecDeque.html), consulted 2026-12-04, show a growable ring interface and motivate explicit front/back operations. Use a teaching variant with both indices explicit and prove its full/empty distinction locally. The JavaScript core mutating methods lesson informs the transition-based example and retains the native array API.
- Files and links: Added 02/1.2 and its three promises, linking the preceding growth proof and array mutation coverage.
- Verification: Extracted and ran the example on Node 26.14.0 Windows x64. The twelve assertions passed and stdout matched. Confirmed wrapped-full state, growth preserving logical order, front and back removal, empty, and reuse as a stack. Replacing the growth copy with physical-order copying failed the drain assertion as expected. Inspected index invariants and required sections, validated local links, and ran `git diff --check`.

#### 02/1.3 Hash Tables Maps and Sets

- Research and overlap: [ECMAScript 2026](https://262.ecma-international.org/17.0/index.html#sec-map-objects) [and its Set clause](https://262.ecma-international.org/17.0/index.html#sec-set-objects) provide equality and average sublinear access requirements. [Morin's linear-probing chapter](https://opendatastructures.org/ods-java/5_2_LinearHashTable_Linear_.html) provides the never-used versus deleted invariant. [Abseil's Swiss Tables notes](https://abseil.io/about/design/swisstables), consulted 2026-12-04, give production context for deleted versus empty markers and qualify the cost model. JavaScript's Map operations leaf informs concrete API comparison; the normative guarantee here follows ECMAScript.
- Files and links: Added 02/1.3 and its promises. Linked circular index movement and the JavaScript Map API owner.
- Verification: Extracted and executed the example on Node 26.14.0 Windows x64. All 17 assertions passed, covering collisions, deletion, update behind a tombstone, reuse, a full probe cycle, native key distinctions and stored undefined. Replacing the tombstone assignment with undefined failed the expected through-deletion assertion. Checked exact stdout, probe reasoning, required sections and changed local links, and ran `git diff --check`.

#### 02/1.4 Potential Functions and Amortized Cost

- Research and overlap: [Tarjan's original paper](https://courses.cs.duke.edu/fall11/cps234/reading/Tarjan85_AmortizedComplexity.pdf#page=2) (1985) establishes the endpoint identity and the role of nonnegative potential. [MIT 6.046J](https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/13e2c7d165259712327af0af312a068e_MIT6_046JS15_lec05.pdf#page=4) (2015) explains credit as a function of state. [The University of Washington Bothell teaching notes](https://mgav-uwb.github.io/UWB-CSS-343-AU26/textbook/foundations/foundation-amortized-analysis.html), consulted 2026-12-04, offer a concrete append comparison. Follow the JavaScript Length invariants leaf's treatment of a state relation across updates. Reuse 02/1.1 for implementation and 01/2.2 for the introductory amortized model, adding the derivation of the potential and its applicability.
- Files and links: Added the approved revision 2 unit 02/1.4 and its promises. Linked dynamic growth and aggregate analysis.
- Verification: Ran the extracted simulation on Node 26.14.0 Windows x64. Ten assertions passed, including six endpoint nonnegativity checks plus exact write counts, constant charges and the final balance identity. Matched stdout, checked the ordinary and resizing algebra, examined delete and different initial-state limits, validated required sections and local links, and ran `git diff --check`.

#### 02/2.1 Binary Trees Search Trees and Balance

- Research and overlap: [MIT 6.006, Binary Trees II](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/a2c80596cf4a2b5fbc854afdd2f23dcb_MIT6_006S20_lec7.pdf#page=2) (2020) supports rotation and height arguments. [Morin's unbalanced search tree](https://opendatastructures.org/ods-java/6_2_BinarySearchTree_Unbala.html), consulted 2026-12-04, supplies successor deletion and clarifies the dependence on height. The JavaScript recursion lesson provides calibration for tracing across calls and covers stack execution. This unit owns the ordered tree model and one worked AVL rotation; it leaves stored subtree counts to 02/2.4.
- Files and links: Added 02/2.1 and the ordered-structures section to the domain index. Linked the proof foundations and the existing stack and recursion lesson.
- Verification: Ran the exact script on Node 26.14.0 Windows x64. Twelve assertions passed, covering chain height, imbalance and repaired heights, preserved middle subtree, membership, duplicate policy, and deletion cases. Two separate assertions checked the displayed pre- and postorder traces. Compared stdout, inspected the order and height arguments and required sections, checked changed local links, and ran `git diff --check`.

#### 02/2.2 Binary Heaps and Priority Queues

- Research and overlap: [Princeton COS 226 priority queue slides](https://www.cs.princeton.edu/courses/archive/spring20/cos226/lectures/24PriorityQueues.pdf) (2020) establish the heap-shape and bottom-up construction argument. The companion HTML was inaccessible through the search tool, so use the open slides. [Python's standard heapq docs](https://docs.python.org/3/library/heapq.html#priority-queue-implementation-notes), consulted 2026-12-04, explain arrival counters as secondary keys. The JavaScript Reducing and sorting benchmark leaf supplies the comparator focus. The new lesson owns the priority-queue algorithm; full sorting and comparator-law examples are separate scope.
- Files and links: Added 02/2.2 and its promises, linking the different ordering rule of binary search trees and the earlier tie-policy contract.
- Verification: Ran the extracted script on Node 26.14.0 Windows x64. Nine assertions passed, covering fixed tie order, empty behavior, complete drains, preserved input, and observed construction counts of 10 and 13 comparisons. A separate seeded comparison of 150 mixed histories and 4,800 operations matched a sorted array model, including size and peek checks. Verified stdout, required sections and local links, and ran `git diff --check`.

#### 02/2.3 Choosing a Structure from an Operation Mix

- Research and overlap: [MIT 6.006 data structure interfaces](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/79a07dc1cb47d76dae2ffedc701e3d2b_MIT6_006S20_lec2.pdf#page=2) (2020) distinguishes sequence, set and ordered operations. [SQLite's query planner](https://www.sqlite.org/queryplanner.html#searching_and_sorting_at_the_same_time) and [PostgreSQL index introduction](https://www.postgresql.org/docs/current/indexes-intro.html), consulted 2026-12-04, show the query and update sides of indexing in production. JavaScript's Performance hidden costs leaf provides calibration for representative workloads and remains the owner of the runtime measurement questions. This unit compares operation counts and freshness without reproducing search algorithms or claiming wall-clock gains.
- Files and links: Added 02/2.3 and its promises. Linked hash-based lookup, balanced-tree ordering and collection measurement.
- Verification: Ran the extracted example on Node 26.14.0 Windows x64. Ten assertions passed. Observed the 10 equality checks, four Set build and four query calls, duplicate handling, and correct successor answers at each snapshot. Compared exact stdout, inspected the model and required sections, checked changed local links, and ran `git diff --check`.

#### 02/2.4 Augmenting a Balanced Tree

- Research and overlap: [MIT 6.046J Lecture 9](https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/fc870caae0e6812787bb5d50ea4d5e24_MIT6_046JS15_lec09.pdf#page=2) (2015) describes subtree-size rank selection. [MIT 6.006 AVL notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/a2c80596cf4a2b5fbc854afdd2f23dcb_MIT6_006S20_lec7.pdf#page=5) (2020) establish local refresh of subtree metadata. [GNU libstdc++ policy design](https://gcc.gnu.org/onlinedocs/libstdc%2B%2B/manual/policy_data_structures_design.html), consulted 2026-12-04, supplies an example in use. The JavaScript recursion leaf is the reference for tracing return-time work over nested calls. Earlier lessons own the search-tree and rotation concepts; this revision 2 unit adds metadata and rank selection.
- Files and links: Added 02/2.4 and its promises. Linked basic AVL rotation, operation mix, and independent testing.
- Verification: Ran the exact script on Node 26.14.0 Windows x64 and matched all expected output. Checked every valid rank, neighboring invalid ranks, strict ordering, cached metadata and balance after all published updates. A separate seeded comparison of 1,000 insertions and deletions matched a sorted set model and independently recomputed the tree metadata after each update. Omitting the demoted-node metadata refresh in the right rotation failed as intended. Verified local links and required sections, and ran `git diff --check`.

#### 02/3.1 Overlaps to avoid

- Research and overlap: [The Fenwick tree teaching guide](https://cp-algorithms.com/data_structures/fenwick.html), consulted 2026-12-04, illustrates why positional updates change maintained aggregates. [Princeton COS 226 dynamic connectivity](https://www.cs.princeton.edu/courses/archive/fall19/cos226/lectures/15UnionFind.pdf#page=9) (2019) models components and edge insertion. Its companion HTML was inaccessible and the course slides supplied the fallback. Use the JavaScript Collections boundaries leaf as editorial calibration for precise routing. The range and connectivity domains are planned; the guide points to the track outline and existing collection and vocabulary owner lessons.
- Files and links: Added 02/3.1, the domain's last index entry, and the completed domain label in the track index.
- Verification: Checked the two worked interval totals independently on Node 26.14.0 Windows x64. Traced the connectivity examples by the named edges. Confirmed all nine approved leaves are indexed, required numbered sections appear in order, and all 49 local links across twelve pages resolve. Ran `git diff --check`.

#### 03/1.1 Binary Search and Boundary Positions

- Research and overlap: [Python bisect](https://docs.python.org/3/library/bisect.html), consulted 2026-12-04, defines left and right insertion partitions. [Bloch's engineering postmortem](https://research.google/blog/extra-extra-read-all-about-it-nearly-all-binary-searches-and-mergesorts-are-broken/) (2006) establishes the midpoint representation failure in Java. [The binary search specialist guide](https://cp-algorithms.com/num_methods/binary_search.html) offers related boundary reasoning. JavaScript's Searching and testing leaf calibrates comparison of missing, equal and end-position behavior and retains ownership of language library scans. This unit owns the half-open boundary proof on indexed sorted data.
- Files and links: Started domain 03, added 03/1.1, and linked the domain in the track index. Linked earlier invariants and JavaScript search APIs.
- Verification: Ran the extracted program on Node 26.14.0 Windows x64 and matched stdout. Checked 18 published assertions and 1,260 exhaustive sorted-array and target cases against linear counts. Treating equal values as strictly smaller failed the expected lower-bound assertion. Inspected endpoints and shrinking range reasoning, checked required headings and local links, and ran `git diff --check`.

#### 03/1.2 Binary Search on a Monotone Predicate

- Research and overlap: [CSES Array Division](https://cses.fi/problemset/task/1085) and [Split Array Largest Sum](https://leetcode.com/problems/split-array-largest-sum/) supplied neighboring exact-group contracts. The [USACO monotone-search guide](https://usaco.guide/silver/binary-search) and [specialist predicate search](https://cp-algorithms.com/num_methods/binary_search.html), consulted 2026-12-04, support deriving a discard rule from monotonicity. The JavaScript Promise chaining lesson calibrates tracing the consequence of each step through a worked example. Continue the modeled problem from 01/1.1 with at-most-day feasibility, a constructive proof, and an allocation witness.
- Files and links: Added 03/1.2 and its promises. Linked the original workload model, the boundary search, and reference testing.
- Verification: Ran the exact script on Node 26.14.0 Windows x64. Nine published assertions passed, including the deliberate false-monotonicity result. Verified exact stdout and compared 2,005 small workload and day-limit cases with exhaustive cuts. Independently checked that each witness covers all jobs in order, meets the cap, and fits the day limit. Inspected the two proof obligations and required headings, checked changed local links, and ran `git diff --check`.

#### 03/1.3 Comparison Order Stability and Ties

- Research and overlap: [ECMAScript 2026 sorting semantics](https://262.ecma-international.org/17.0/index.html#sec-sortindexedproperties) supplies the comparator and stability guarantees. [V8's stable-sort note](https://v8.dev/features/stable-sort) gives the practical equal-key interpretation. [Python's key-function guide](https://docs.python.org/3/howto/sorting.html#key-functions), consulted 2026-12-04, supplies an example of extracting each key once. Use the JavaScript Reducing and sorting leaf for calibration and language API navigation. This lesson isolates comparator checks, tie policy, and key extraction cost.
- Files and links: Added 03/1.3 and its promises. Linked JavaScript sorting mechanics and the earlier partitioned tie review.
- Verification: Ran the extracted script on Node 26.14.0 Windows x64 and compared stdout. The faulty comparator fails the sign checker as expected, the stable and explicit tie-order checks pass, and the original order is preserved. Observed 14 repeated versus five cached key extractions and recorded the actual observed output. Inspected the limitations of finite comparator tests, verified required headings and local links, and ran `git diff --check`.

#### 03/2.1 Insertion Merge and Heap Sorting

- Research and overlap: [Princeton Elementary Sorts](https://www.cs.princeton.edu/courses/archive/fall15/cos226/lectures/21ElementarySorts.pdf#page=36) (2015) explains near-order and insertion work. [Princeton Priority Queues and Heapsort](https://www.cs.princeton.edu/courses/archive/spring20/cos226/lectures/24PriorityQueues.pdf) (2020) supplies the shrinking heap and sorted suffix invariant. [CPython's original sort notes](https://github.com/python/cpython/blob/main/Objects/listsort.txt), consulted 2026-12-04, show how production adaptive merging can exploit existing order. The JavaScript Reducing and sorting benchmark leaf supplies editorial calibration for observable equal-key output; its built-in mechanics stay there. Reuse 02/2.2 for heap maintenance and 03/1.3 for comparator semantics.
- Files and links: Added 03/2.1 and the sorting and order statistics section. Linked heap maintenance, the comparator lesson and cost terminology.
- Verification: Extracted and ran the exact example on Node 26.14.0 Windows x64. All nine published comparisons to expected results passed. Recorded actual comparator counts and the deliberate unstable heap tie order. A separate exhaustive check on 1,093 arrays compared keys and preserved identities for all three algorithms and stable order for insertion and merge. Verified stdout, required sections and changed local links, and ran `git diff --check`.

#### 03/2.2 Partitioning Quicksort and Quickselect

- Research and overlap: [Bentley and McIlroy's original sort report](https://gallium.inria.fr/~maranget/X/421/09/bentley93engineering.pdf) (1993) motivates three-way partitioning for repeated keys and distinguishes the four-region teaching invariant from their tuned final variant. [Princeton Quicksort](https://www.cs.princeton.edu/courses/archive/spr14/cos226/lectures/23Quicksort.pdf) (2014) and [Oregon State Quickselect](https://web.engr.oregonstate.edu/~huanlian/algorithms_course/1-datastructures/quickselect.html), consulted 2026-12-04, support distinct-key average-cost reasoning and the selection contract. The JavaScript recursion lesson calibrates the discussion of path depth. Use 03/1.3 for equality and 01/2.2 for the general distinctions between cost guarantees.
- Files and links: Added 03/2.2 and its promises, linking prior comparator and cost-guarantee owners.
- Verification: Ran the extracted program on Node 26.14.0 Windows x64. Eight published assertions passed. Observed the three equal ranks and 14 checks on the forced extreme path. A separate check compared 1,093 arrays and every valid rank against a sorted reference under first and last pivot policies. Checked stdout, region and expected-cost reasoning, required sections, local links, and `git diff --check`.

#### 03/2.3 Counting Radix Sorting and the Comparison Lower Bound

- Research and overlap: [MIT 6.006 Linear Sorting](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/78a3c3444de1ff837f81e52991c24a86_MIT6_006S20_lec5.pdf#page=2) (2020) supplies the decision-tree model and limited-universe exception. [Princeton string sorts slides](https://www.cs.princeton.edu/courses/archive/spring16/cos226/lectures/L01_51StringSorts-2x2.pdf#page=13) (2016) establish frequency and offset stages and stable digit passes. The JavaScript Safe integers leaf calibrates pairing representative boundaries with observed results. Link it for language representation, and use the prior stability lesson for equal-order terminology.
- Files and links: Added 03/2.3 and its promises, linking stability and integer representation.
- Verification: Ran the extracted script on Node 26.14.0 Windows x64. Seven assertions passed, covering exact keys, tie identity, immutable input, empty and zero inputs, and the maximum accepted key. A separate 500-array seeded check matched stable native reference order for both counting and radix. Checked the formula including initial scan, exact output, required sections and changed links, and ran `git diff --check`.

#### 03/2.4 Choosing Full Sort Selection or Top K

- Research and overlap: [The C++ working draft's nth_element contract](https://eel.is/c++draft/alg.nth.element) distinguishes rank selection from fully ordering the sides. [CPython's heapq implementation notes](https://github.com/python/cpython/blob/main/Lib/heapq.py), consulted 2026-12-04, describe the single-pass bounded heap and data-dependent comparison costs. [Word Aligned's top-tags case study](https://wordaligned.org/articles/top-ten-tags) illustrates a workload with small k and a fixed ordered result. Its historical timings do not establish JavaScript performance. The JavaScript Reducing and sorting benchmark leaf supplies calibration for equal-output comparison. Reuse 02/2.2 and 03/2.2 declarations instead of redefining their algorithms.
- Files and links: Added 03/2.4 and its promises, linking reusable examples and selection and tie reasoning.
- Verification: Extracted the three exact prior selection declarations and the heap class, added the specified exports, and ran the three-file example on Node 26.14.0 Windows x64. All seven assertions passed, covering rank, dense cutoff ties, reversed source, zero and oversized k, and one-pass visits. Matched stdout, inspected the heap invariant and workload costs, verified required headings and local links, and ran `git diff --check`.

#### 03/3.1 Overlaps to avoid

- Research and overlap: [PostgreSQL's tuplesort source notes](https://doxygen.postgresql.org/tuplesort_8c_source.html), development snapshot consulted 2026-12-04, show real distinctions between local sorting, run generation, merge heads, buffering, and passes. The JavaScript Arrays boundaries leaf calibrates routing to an existing owner. The guide links native API mechanics, heap maintenance, and boundary and tie proofs, with references to the outline for forthcoming recurrence and external sorting domains.
- Files and links: Added 03/3.1, its domain index entry, and the completed domain label in the track index.
- Verification: Traced the four-item merge by hand and checked that discarding both unread tails loses records. Confirmed all eight approved leaves are indexed, required numbered sections appear in order, and all 51 local links across eleven pages resolve. Ran `git diff --check`.

#### 04/1.1 Two Pointers and Sliding Windows

- Research and overlap: [USACO Guide Two Pointers](https://usaco.guide/silver/two-pointers) distinguishes opposing endpoints from windows. [Competitive Programmer's Handbook](https://classesarchive.usaco.guide/CPH.pdf#page=91) provides a fixed-window model. [Codeforces' signed-input question](https://codeforces.com/blog/entry/98939), consulted 2026-12-04, supplies the failure question; the lesson uses its own minimal signed example and observed local results. Use the JavaScript Holes versus undefined leaf for side-by-side boundary examples. Retain the canonical pair oracle and monotonic predicate proof in domains 01 and 03.
- Files and links: Started domain 04 with its index and first lesson, and linked it in the track index. Linked the existing oracle and monotonic-discard lessons.
- Verification: Extracted and ran the exact example on Node 26.14.0 Windows x64. Ten assertions passed, covering pair indices and repeated values, signed fixed-width sums, nonnegative variable windows, and the intentional signed-input failure. A separate set of 2,548 pair and window cases matched independent baselines, with all valid fixed widths also checked on the signed variants. Matched stdout, inspected movement proofs and required sections, checked changed local links, and ran `git diff --check`.

#### 04/1.2 Monotonic Stacks and Deques

- Research and overlap: [CSES Nearest Smaller Values](https://cses.fi/problemset/task/1645/) supplies an adjacent strict nearest-position contract. [USACO Guide Sliding Window](https://usaco.guide/gold/sliding-window) explains dominance and deque operations. [Lemire's original streaming filter](https://arxiv.org/abs/cs/0610046) (2006 preprint) distinguishes simultaneous extrema and a more specific comparison bound from this single-maximum lesson. The JavaScript core mutating array methods lesson calibrates the step-by-step changes and still owns the array API. Reuse 02/1.2 for deque mechanics and 04/1.1 for interval terminology.
- Files and links: Added 04/1.2 and its promises, linking the original ring class, moving boundaries and amortized operations.
- Verification: Extracted the published ring class, added the exact inspection methods and export, and ran the two-file example on Node 26.14.0 Windows x64. All seven assertions passed and stdout matched. Independent scans checked next-greater outputs and 1,641 array-width combinations. Replacing the deque's strict back comparison with a non-strict comparison failed the earliest-tie check. Verified required sections, local links, and `git diff --check`.

#### 04/2.1 Prefix Sums Difference Arrays and Signed Subarrays

- Research and overlap: [USACO Guide Prefix Sums](https://usaco.guide/silver/prefix-sums) explains static interval queries. [AtCoder's Range Addition editorial](https://atcoder.jp/contests/awc0044/editorial/18004?lang=en) gives the boundary-marker pattern. [CSES Subarray Sums II](https://cses.fi/problemset/task/1661/) supplies the signed exact-count contract. These sources were consulted 2026-12-04. The JavaScript Holes versus undefined benchmark leaf informs distinguishing adjacent boundary cases by observed results. Reuse 04/1.1 for signed-window failure and 02/1.3 for native map behavior.
- Files and links: Added 04/2.1 and the static and updated ranges section, linking moving windows and hash-based lookup.
- Verification: Ran the extracted program on Node 26.14.0 Windows x64. All nine assertions passed and stdout matched. A separate set of 2,548 exact-target cases, direct prefix comparisons, and 200 generated update batches matched independent baselines. Moving the frequency update before its query failed on the all-zero fixture as intended. Verified required sections, local links, and `git diff --check`.

#### 04/2.2 Fenwick Trees and Coordinate Compression

- Research and overlap: [Fenwick's original 1994 paper](https://www.plouffe.fr/OEIS/archive_in_pdf/spe884.pdf) establishes the binary block decomposition. The [Fenwick teaching guide](https://cp-algorithms.com/data_structures/fenwick.html) contrasts index conventions and [USACO Guide Coordinate Compression](https://usaco.guide/silver/sorting-custom#coordinate-compression) clarifies separating ranks from original positions. [ECMAScript 2026](https://262.ecma-international.org/17.0/index.html#sec-numberbitwiseop) defines signed bitwise conversion. The JavaScript Safe integers leaf informs explicit representation bounds. Reuse 04/2.1 for prefix subtraction and 03/1.1 for absent thresholds.
- Files and links: Added 04/2.2 and its promises, linking prefix arrays and boundary search.
- Verification: Ran the extracted script on Node 26.14.0 Windows x64, with ten published assertions and matching stdout. Independently checked every prefix endpoint after each of 1,000 seeded point updates. Observed the negative bitwise result at 2^31 and verified the constructor rejects that size before allocation. Checked block reasoning, required sections and changed local links, and ran `git diff --check`.

#### 04/2.3 Segment Trees and Lazy Range Updates

- Research and overlap: [AtCoder Library](https://atcoder.github.io/ac-library/production/document_en/lazysegtree.html) specifies the neutral aggregate, identity mapping, and new-after-old tag composition separately. [CSES Range Updates and Sums](https://cses.fi/problemset/task/1735/) supplies an established add/set/sum problem. The [specialist segment tree guide](https://cp-algorithms.com/data_structures/segment_tree.html) and [the Codeforces tag-order question](https://codeforces.com/blog/entry/80182?mobile=false) expose separate assignment and addition behaviors. The JavaScript Promise chaining lesson calibrates tracing the consequences of changing order. Reuse 04/2.1 and 04/2.2 for their static and point-update models.
- Files and links: Added 04/2.3 and its promises, linking the batch and point-update alternatives.
- Verification: Ran the extracted script on Node 26.14.0 Windows x64, with nine assertions and matching stdout. Independently checked 600 mixed updates and ensuing range queries against direct array updates. Reversing composition order failed the partial query with actual 14 and expected 10. Checked the interval combine and tag invariants, required sections and changed local links, and ran `git diff --check`.

#### 04/2.4 Selecting a Range Query Index

- Research and overlap: [The sparse table teaching guide](https://cp-algorithms.com/data_structures/sparse-table.html), consulted 2026-12-04, supports the overlapping-block proof and idempotence requirement. [Fischer and Heun's static RMQ paper](https://ae.iti.kit.edu/download/rmq.pdf) (2011) establishes that more space-efficient indexes exist under a static contract. This lesson returns minimum values, while that paper formally asks for minimum positions. JavaScript's Performance hidden costs leaf calibrates whole-workload cost comparisons. Link existing prefix, Fenwick, segment tree and deque explanations instead of repeating their algorithms.
- Files and links: Added 04/2.4 and its promises, linking prior range structures, the general operation-mix lesson and fixed-width extrema.
- Verification: Ran the extracted script on Node 26.14.0 Windows x64, with seven assertions and matching stdout. Checked every interval of 101 seeded snapshots against direct scans and independently verified the overlapping-block sum counterexample. Recorded build and query comparison counts, inspected stale-snapshot behavior and required sections, checked changed local links, and ran `git diff --check`.

#### 04/3.1 Overlaps to avoid

- Research and overlap: [Apache Beam's programming guide](https://beam.apache.org/documentation/programming-guide/#watermarks-and-late-data), consulted 2026-12-04, distinguishes event time from processing and defines late-data behavior. [The Dataflow Model practitioners' paper](https://research.google/pubs/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cost-in-massive-scale-unbounded-out-of-order-data-processing/) (2015) explains why out-of-order data creates correctness, latency, and cost choices. The JavaScript Iterables boundaries leaf calibrates routing from position semantics to input delivery. Keep implementation of stream timing in the planned production domain.
- Files and links: Added 04/3.1, the domain's last index entry, and the completed domain label in the track index. Links point to the existing deque, search, interval and iteration owners.
- Verification: Independently checked three arrival versus event-time totals on Node 26.14.0 Windows x64. Confirmed all seven approved leaves are indexed, required numbered sections appear in order, and all 50 local links across ten pages resolve. Ran `git diff --check`.

#### 05/1.1 Recursion Trees and Recurrences

- Research and overlap: [MIT 6.046J's merge sort lecture](https://ocw.mit.edu/courses/6-046j-introduction-to-algorithms-sma-5503-fall-2005/2ad701cf6e05ad46c9962644924a826e_-EQTVuAhSFY.pdf#page=1) establishes the split-and-merge recurrence. [Oregon State's Master theorem chapter](https://web.engr.oregonstate.edu/~huanlian/algorithms_course/1-datastructures/master.html) and [UC Irvine's recursion notes](https://ics.uci.edu/~kazuhak/notes/ics-46/lec-06/en-US/), consulted 2026-12-04, distinguish equal-size fractional splits from subtractive shrink. The JavaScript recursion lesson calibrates the discussion of suspended calls and retains ownership of runtime stack limits. Reuse 03/2.1 for merging and 01/1.3 for termination.
- Files and links: Started domain 05 with its index and 05/1.1. Linked the existing merge, induction and JavaScript recursion lessons.
- Verification: Extracted the published script and ran it on Node 26.14.0 Windows x64. Four assertions passed and stdout matched. Nine independent checks confirmed counts via level-order expansion or direct sums. Inspected the size-rounding argument, the theorem's balanced case, stack and scratch costs, and the required numbered sections. Validated changed local links and ran `git diff --check`.

#### 05/1.2 Inversion Counting during Merge

- Research and overlap: [Sedgewick and Wayne's Inversions documentation](https://algs4.cs.princeton.edu/code/javadoc/edu/princeton/cs/algs4/Inversions.html) gives the strict index-pair definition. [University of Washington's sorting chapter](https://courses.cs.washington.edu/courses/cse417/25au/readings/sorting.html) builds intuition around overtaking values. [Princeton's KendallTau implementation](https://algs4.cs.princeton.edu/25applications/KendallTau.java.html) motivates the connection to order disagreement under a distinct permutation contract. This lesson uses tied observation times with a strict pair definition. JavaScript's Reducing and sorting leaf calibrates observable equality behavior. Reuse 03/2.1 for merging and 05/1.1 for the recurrence.
- Files and links: Added 05/1.2 and its promises, linking the merge, recurrence and pair oracle explanations.
- Verification: Ran the extracted script on Node 26.14.0 Windows x64, with six assertions and matching stdout. An additional 1,093 arrays over three signed keys matched the direct pair oracle. Using a strict left comparison failed as expected. Inspected pair attribution, capacity and output reasoning, required sections and changed links, and ran `git diff --check`.

#### 05/1.3 Meet in the Middle

- Research and overlap: [Horowitz and Sahni's partition paper](https://www.cise.ufl.edu/~sahni/papers/computingPartitions.pdf) establishes the split by subsets. [CSES Meet in the Middle](https://cses.fi/problemset/task/1628) and the [USACO Guide](https://usaco.guide/gold/meet-in-the-middle) support comparing decision, witness and count contracts. [The Codeforces fixed-cardinality question](https://codeforces.com/blog/entry/141413) surfaced the sum-only key failure; the lesson uses its own fixture. JavaScript's Safe integers leaf calibrates explicit exactness bounds. Reuse 02/1.3 for native map semantics and 01/1.2 for the oracle design.
- Files and links: Added 05/1.3 and its promises, linking the pair oracle and hash lookup lessons.
- Verification: Ran the extracted script on Node 26.14.0 Windows x64, with seven assertions and matching stdout. Checked 4,732 signed input and target cases against full mask enumeration, validating witnesses independently. A truthiness check on the left mask failed as expected. Inspected soundness, completeness, hash model assumptions, recursive generator forwarding costs, required numbered sections and changed links, and ran `git diff --check`.

#### 05/2.1 Backtracking State Choices and Undo

- Research and overlap: [Stanford CS106B](https://web.stanford.edu/class/archive/cs/cs106b/cs106b.1244/lectures/11-backtracking1/) and its [Recursion Exploration handout](https://web.stanford.edu/class/archive/cs/cs106b/cs106b.1186/handouts/midterm/4-Exploration.pdf#page=2) organize search around applying and reversing a local choice. The JavaScript Immutability identity and copying leaf calibrates the aliased-output case and remains the owner of shallow-copy mechanics. Reuse 01/1.3 for invariants and 05/1.1 for active depth. This lesson owns exact assignment enumeration and shared search state.
- Files and links: Added 05/2.1 and the exact search section, linking proof, stack and JavaScript copying explanations.
- Verification: Ran the extracted script on Node 26.14.0 Windows x64, with matching stdout. Five published comparisons checked valid assignments, duplicate prevention, dead ends and the empty problem. Verified 512 eligibility combinations against direct Cartesian enumeration and checked the mentor's failed-first-choice fixture. Both missing-undo and aliased-result mutations failed as expected. Inspected numbered sections and changed links, and ran `git diff --check`.

#### 05/2.2 Sound Pruning and Branch and Bound

- Research and overlap: [Lawler and Wood's survey](https://pubsonline.informs.org/doi/abs/10.1287/opre.14.4.699) and [Kolesar's knapsack algorithm](https://business.columbia.edu/sites/default/files-efs/pubfiles/4407/kolesar_branch_bound.pdf#page=5) establish branch bounds, feasibility and relaxations. [Politecnico di Milano's worked notes](https://amaldi.faculty.polimi.it/SlidesFOR-19-20/FOR-exercises-19-20/ex-5.1-5.3.pdf#page=4) illustrate the relaxed bound in use. The JavaScript Promise chaining lesson calibrates tracing the consequences of changing one decision. Reuse 05/2.1 for state and undo and keep DP and general integer-model lessons in their approved domains.
- Files and links: Added 05/2.2 and its promises, linking backtracking and independent verification.
- Verification: Ran the extracted script on Node 26.14.0 Windows x64, with six assertions and matching stdout. The legal bound found 9 and the intentionally invalid packing estimate returned 6. Independently checked objective and witnesses on 500 generated cases by exhaustive enumeration and checked the stated visit floor on seven uniform cases. Inspected numbered sections and changed links, and ran `git diff --check`.

#### 05/2.3 Search Cost and Output Size

- Research and overlap: [Princeton's nonrecursive DFS exercises](https://algs4.cs.princeton.edu/41graph/) distinguish explicit iterator frames from putting all siblings on a stack. [The official OR-Tools CP-SAT status documentation](https://developers.google.com/optimization/cp/cp_solver/) illustrates incomplete versus proven infeasible outcomes. [Strozecki's enumeration notes](https://yann-strozecki.github.io/Manuscript.pdf#page=19) inform the distinct work and output counts. The JavaScript recursion lesson calibrates the discussion of suspended loops. Reuse 05/2.1 for eligibility and 01/2.1 for work and storage definitions.
- Files and links: Added 05/2.3 and its promises, linking recursion, costs and pruning.
- Verification: Ran the extracted script on Node 26.14.0 Windows x64, with matching stdout and five assertions, including zero and exact check limits. A separate recursive event reference checked statuses, witnesses, visits and checks in 4,096 workload-and-budget combinations, plus the mentor's exact eleven-check case. Inspected numbered sections and changed links, and ran `git diff --check`.

#### 05/3.1 Overlaps to avoid

- Research and overlap: [MIT 6.006 dynamic programming recitation](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/6022dc36557c5e5df2ad0a77e9463855_MIT6_006S20_r15.pdf#page=1) establishes the distinction between divide-and-conquer and repeated subproblems. [OR-Tools employee scheduling](https://developers.google.com/optimization/scheduling/employee_scheduling) illustrates why a more constrained assignment may need a distinct model. JavaScript Functions boundaries supplies the editorial example for routing runtime mechanics. Use the existing induction, recursion and pruning leaves, and the published outline for future solver and dynamic programming chapters.
- Files and links: Added 05/3.1, the domain's last index entry, and the completed domain label in the track index.
- Verification: Independently checked three assignment quantities on Node 26.14.0 Windows x64, including a history-dependent eligibility variation. Confirmed all seven approved leaves are indexed, required numbered sections appear in order, and all 48 local links across ten pages resolve. Ran `git diff --check`.

#### 06/1.1 Interval Scheduling and the Exchange Argument

- Research and overlap: [MIT 6.046J's interval scheduling lecture](https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/lecture-videos/lecture-1-course-overview-interval-scheduling/) and [Maryland's scheduling notes](https://www.cs.umd.edu/class/fall2017/cmsc451-0101/Lects/lect07-greedy-sched.pdf#page=3) support the constructive exchange. [UW Bothell's interval lesson](https://mgav-uwb.github.io/UWB-CSS-343-AU26/textbook/greedy/algo-interval-scheduling.html) establishes positive duration for the compatibility model. JavaScript's Reducing and sorting leaf calibrates observable input-order ties. Reuse 03/1.3 for stability and 01/1.3 for induction.
- Files and links: Started domain 06 with its index and 06/1.1. Linked the existing tie and proof lessons.
- Verification: Extracted the published script and ran it on Node 26.14.0 Windows x64, with five assertions and matching stdout. Checked 500 generated cases against exhaustive subset compatibility and verified returned schedules independently. Strictly separating touching endpoints failed as expected. Inspected the swap, remaining subproblem, numbered sections and changed local links, and ran `git diff --check`.

#### 06/1.2 Staying Ahead and Optimal Merge Patterns

- Research and overlap: [Cornell's stays-ahead notes](https://www.cs.cornell.edu/courses/cs482/2007su/ahead.pdf#page=1) establish comparing aligned prefixes. [Huffman's original paper](https://web.stanford.edu/class/ee398a/handouts/papers/Huffman%20-%20Min%20Redundancy%20Codes%20-%20IRE52.pdf#page=2) and [Garg's proof](https://users.ece.utexas.edu/~garg/publicbook.pdf#page=116) establish deepest-leaf exchange and pair contraction. JavaScript's Reducing and sorting lesson calibrates side-by-side choices. This lesson models additive file-size cost and leaves storage behavior to domain 14. Reuse 02/2.2 for heap implementation and 06/1.1 for the schedule exchange.
- Files and links: Added 06/1.2 and its promises, linking heap, direct exchange and scan reasoning.
- Verification: Extracted the exact earlier heap class and the new script, added the specified export, and ran them on Node 26.14.0 Windows x64. Six assertions passed and stdout matched. Compared 250 file lists with enumeration of all pair-merge plans, and checked feasibility and every prefix index against all feasible matchings on 400 generated cases. Inspected numbered sections and changed links, and ran `git diff --check`.

#### 06/1.3 Greedy Failure and Constrained Choices

- Research and overlap: [Pearson's change-making paper](https://graal.ens-lyon.fr/~abenoit/algo09/coins2.pdf#page=1) establishes the canonical-system guarantee and counterexample distinction. [MIT 6.046J](https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2012/7f4951b37f95a0046b215c6abec3af59_MIT6_046JS12_lec02.pdf#page=5) compares the unweighted and weighted objectives. JavaScript's Holes versus undefined leaf calibrates changing one condition across otherwise similar inputs. Reuse 06/1.1 for compatibility and the count algorithm and 01/1.2 for independent references. Export the revision 2 fixtures and oracle as a separate module for 07/2.5.
- Files and links: Added 06/1.3 and its promises, linking the original interval algorithm, oracle explanation and approved outline.
- Verification: Extracted the prior scheduler and both new modules and ran the three-file example on Node 26.14.0 Windows x64. Eight published assertions passed and stdout matched. Compared 104 small coin cases against an independent bottom-up calculation, observed the smallest failure for the fixture's coin system, and checked the mentor's changed booking value. Inspected numbered sections and changed links, and ran `git diff --check`.

#### 06/2.1 Overlaps to avoid

- Research and overlap: [MIT 6.046J's minimum spanning tree and approximation notes](https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2012/resources/lecture-notes/) distinguish graph-specific exchange and global approximation guarantees. [The official MIT minimum spanning tree lecture](https://www.youtube.com/watch?v=tKwnms5iRBU) supports routing the tree and cut topic to its domain. The JavaScript Functions boundaries leaf calibrates owner-specific navigation. Route weighted interval reconstruction, graph-specific proofs and approximation to their approved domains.
- Files and links: Added 06/2.1, the domain's last index entry, and the completed domain label in the track index.
- Verification: Independently checked four tree and route quantities for the original and modified triangles on Node 26.14.0 Windows x64. Confirmed all four approved leaves are indexed, required numbered sections appear in order, and all 38 local links across seven pages resolve. Ran `git diff --check`.

#### 07/1.1 Subproblems State and Recurrence

- Research and overlap: [MIT 6.006 Lecture 15](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/9eb3e9a51a7b5b60b0f67c2277f8b0ee_MIT6_006S20_lec15.pdf) supplies the state, relation and dependency-order method. [AtCoder's Frog 1 task](https://atcoder.jp/contests/dp/tasks/dp_a) and [Neo Wang's specialist walkthrough](https://nwatx.me/post/atcoderdp) illustrate two predecessor choices with a different toll rule. The JavaScript recursion lesson calibrates tracing the way subcalls connect. Reuse 05/1.1 for call-tree costs and 06/1.3 for greedy counterexamples.
- Files and links: Started domain 07 with its index and 07/1.1. Linked the existing decomposition and greedy lessons.
- Verification: Extracted the published script and ran it on Node 26.14.0 Windows x64, with five assertions and matching stdout. Enumerated all short routes on 500 generated toll arrays and compared every landing cost, then checked the limited-jump mentor case independently. Inspected state sufficiency, both directions of the recurrence proof, numbered sections and changed local links, and ran `git diff --check`.

#### 07/1.2 Memoization Tabulation and State Compression

- Research and overlap: [MIT 6.006 Lecture 19](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/b6d4083131dd16e7d97f56d04b6e858f_MIT6_006F11_lec19.pdf#page=3) compares memoization, an explicit dependency order and two-state retention. [The DSA Handbook's bottom-up tabulation chapter](https://dsa.handbook.academy/curriculum/dynamic-programming/dp-bottom-up-tabulation/) helps identify the overwrite question. JavaScript Closure patterns supplies its memoization example and retains ownership of closure and cache mechanics. Reuse 07/1.1 for the toll recurrence and 02/1.3 for presence versus value.
- Files and links: Added 07/1.2 and its promises, linking the preceding recurrence and established map and closure owners.
- Verification: Ran the extracted script on Node 26.14.0 Windows x64, with matching stdout and 16 assertions. Compared all three methods with enumeration on 1,093 arrays with closed, free or paid stations. An early overwrite failed as expected. Instrumenting cache evaluations found nine versus 88 on a nine-station zero-toll input when the presence check was replaced by a truthiness check. Inspected numbered sections and changed links, and ran `git diff --check`.

#### 07/1.3 Weighted Interval Scheduling and Reconstruction

- Research and overlap: [The official Kleinberg–Tardos companion slides](https://www.cs.princeton.edu/~wayne/kleinberg-tardos/pearson/06DynamicProgramming.pdf#page=14) derive optimal prefix values and reconstruction. [The job scheduling problem](https://leetcode.com/problems/maximum-profit-in-job-scheduling/) confirms a neighboring touching-endpoint contract. The JavaScript Reducing and sorting benchmark leaf calibrates stable tie behavior. Reuse 03/1.1 for upper-bound search and 06/1.3 for revision 2 fixtures and independent subset scores.
- Files and links: Added 07/1.3 and its promises, linking the upper bound, greedy proof and counterexamples, and state-retention guidance.
- Verification: Ran the three extracted modules on Node 26.14.0 Windows x64, with matching stdout and five assertions. Checked 700 generated cases against exhaustive scores and independently validated ID uniqueness, chronological compatibility and value; checked the changed tie fixture. Replacing the upper bound with a strict predecessor failed on touching bookings. Inspected numbered sections and changed links, and ran `git diff --check`.

#### 07/2.1 Knapsack and Pseudopolynomial Cost

- Research and overlap: [MIT 6.006's knapsack recitation](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/7232b0ff982f501556118a8552654762_MIT6_006S20_r19.pdf#page=1) establishes the capacity-indexed recurrence and encoding distinction. [The specialist knapsack guide](https://cp-algorithms.com/dynamic_programming/knapsack.html) gives the loop invariants. [AtCoder Knapsack 1](https://atcoder.jp/contests/dp/tasks/dp_d) and [its Codeforces loop-order discussion](https://codeforces.com/topic/117008/en1) surface the different stage orders. JavaScript Holes versus undefined calibrates the paired case with one changed condition. Reuse 05/2.2 for search and 07/1.2 for the general overwrite rule.
- Files and links: Added 07/2.1 and the problem families and limits section. Linked the existing branch-and-bound, state compression and subset enumeration explanations.
- Verification: Extracted the published code and ran it on Node 26.14.0 Windows x64, with six assertions and matching stdout. Checked 1,000 scores against a separate enumeration of feasible item counts and checked three exact-weight reachability cases. Changing the 0/1 loop to ascend failed as expected. Inspected numbered sections, validated local links and ran `git diff --check`.

## [2026-12-08 15:48] Session 4 — Resume approved Algorithm Design curriculum revision 2

- Status: DONE
- Context read: Complete shared policy, workflow, quality guide and continuation skill. Read all 910 lines of the prior track log, root and track indexes, dynamic programming index and neighboring recurrence, reconstruction and knapsack material. Use JavaScript's Promise chaining for step-by-step traces and String units for explicit token contracts.
- Plan: Phase: EXECUTION. Continue every remaining unit of approved curriculum revision 2 in order. Units are 07/2.2–2.5 and 07/3.1, then all units in domains 08–15 as enumerated above, including the revision 2 addition 12/1.3. Verify and commit each before advancing. Close after final coverage and navigation checks.
- Approval: Session 3 records explicit user approval on 2026-12-04 for all 110 units of revision 2. On 2026-12-08 the user invoked tutorial-continue for AlgorithmDesign from the paused point.
- Done: Implemented and verified 63 remaining lessons. All 110 approved revision 2 lessons across 15 domains are complete. The last lesson is 15/3.1 at `3fe13691`.
- Decisions: Kept the pinned Node.js 26.14.0 LTS baseline, documented specimen contracts and measured local rather than portable performance. At the user’s request, published the 109-lesson checkpoint at `050277c1` before implementing the final lesson.
- Files touched: Added 63 lesson files and navigational updates in domains 07–15. Updated the track and root indexes and this log. Preserved Sessions 1–3.
- Links fixed / added: Published new unit and domain navigation, maintained cross-links to existing algorithm and tool owners, and marked the track and all domains complete.
- Verification: At the opening, the 47 completed lessons and prior commits matched HEAD `6326323b`. The official Linux x64 Node archive matched its release SHA-256 and reported v26.14.0 LTS. Executed the remaining examples or independent checks on that baseline as recorded per unit, including mutations, exhaustive comparisons and measured workload trials. At closeout, matched all 110 titles and unit IDs to approved revision 2, checked 63 individual lesson commits and preserved closed history. Verified required numbered sections and 601 relative links across the log, lessons and indexes, and ran `git diff --check`.
- Next steps: None. The approved curriculum and its verification are complete.

### Session 4 execution evidence

#### 07/2.2 Sequence Alignment and Edit Distance

- Done: Implemented 07/2.2, bringing the track to 48 of 110 lessons.
- Research and overlap: [Wagner and Fischer (1974)](https://computingbiology.github.io/docs/wagner1974.pdf) connects edit operations to ordered alignment. [MIT 6.006 Recitation 16](https://live.ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/487dc976eabd0f9bcd6a3c385203ea27_MIT6_006S20_r16.pdf#page=3) motivates prefix states and traceback. [CSES Edit Distance](https://cses.fi/problemset/task/1639) asks for only the score, clarifying when rolling rows suffice. [Drozdek's alignment paper abstract](https://journals.agh.edu.pl/csci/article/view/3601) corroborates the existence of linear-space reconstruction. These sources were consulted 2026-12-08. JavaScript Promise chaining calibrates causal tracing and JavaScript String units retains ownership of Unicode mechanics. Reuse 07/1.2 for compression and 07/1.3 for prior witness reasoning.
- Files touched: Added the 07/2.2 leaf and its domain index promises. Updated this log, including a shell quoting omission in the recovery commit that had dropped the prior HEAD hash.
- Links fixed / added: Linked existing state compression, weighted interval reconstruction and JavaScript string-unit lessons.
- Verification: Extracted the published example and ran it on official Node 26.14.0 Linux x64. All published checks passed and stdout matched. Compared 961 binary string pairs with a separate breadth-first search over edited strings and checked that every script consumed its source, produced its target, and had the optimal cost. A zero-border mutation failed as expected. Inspected promise coverage, required headings, local links and the staged diff.

#### 07/2.3 Subset States and Bitmasks

- Done: Implemented 07/2.3, bringing the track to 49 of 110 lessons.
- Research and overlap: [Stanford CS161L subset DP notes](https://graphics.stanford.edu/courses/cs161l-14-spring/slides/Week6.pdf#page=19) establish numeric fill order. [AtCoder Matching](https://atcoder.jp/contests/dp/tasks/dp_o) shows a neighboring compatibility-and-counting contract, accessed by direct HTTP after the browser error. [Archon's specialist lesson](https://archon.ayushjadaun.com/algorithms/dynamic-programming/bitmask-dp) helped frame why the worker index is redundant. [ECMAScript 2026](https://tc39.es/ecma262/2026/multipage/ecmascript-data-types-and-values.html) establishes signed Number masking and separate BigInt shifts. Sources consulted 2026-12-08. JavaScript Safe integers supplies the boundary-example model. Reuse 05/2.1 for exhaustive assignment and 05/1.3 for mask-based enumeration.
- Files touched: Added 07/2.3 and its domain index promises. Updated this log.
- Links fixed / added: Linked existing backtracking, subset enumeration, recurrence and JavaScript numeric representation.
- Verification: Ran the extracted script on Node 26.14.0 Linux x64 and matched stdout. Eight assertions covered a valid minimum, a zero-cost tie, infeasible and empty cases, refusal above the teaching limit, and three shift boundaries. Compared 500 generated matrices against exhaustive search and independently checked witness cost and exclusive assignments. Overwriting the parent on equality failed as expected. Inspected promise coverage, required headings, local links and staged diff.

#### 07/2.4 Tree States and Postorder Evaluation

- Done: Implemented 07/2.4, bringing the track to 50 of 110 lessons.
- Research and overlap: [Caltech CS38](https://users.cms.caltech.edu/~umans/cs38/lec17.pdf#page=18) establishes the weighted take and skip recurrences. [Illinois CS/ECE 374](https://courses.grainger.illinois.edu/cs374al1/fa2026/lectures/tree-dynamic-programming.html) compares child and grandchild recurrences and explains why aggregate edge counts matter. [Jue Guo's teaching note](https://jue-guo.com/teaching/algo/06-dynamic-programming/#independent-sets-in-trees) supplies an unweighted example of reversing discovery order and walking a witness downward. Sources consulted 2026-12-08. JavaScript Recursion stacks supplies the comparison with call depth. Reuse 02/2.1 for tree terminology and 07/1.3 for prior witness reasoning.
- Files touched: Added 07/2.4 and its promises. Updated this log.
- Links fixed / added: Linked existing binary tree, JavaScript recursion and weighted scheduling lessons.
- Verification: Ran the extracted script on Node 26.14.0 Linux x64 and matched stdout. Five published assertions passed. Checked 500 generated trees against exhaustive subsets, independently checked each witness, checked the score and witness at the mentor tie, and ran a 100,000-node chain. Dropping all benefits below excluded children failed as expected. Inspected promise coverage, required headings, local links and staged diff.

#### 07/2.5 State Review and Optimization Lab

- Done: Implemented 07/2.5, bringing the track to 51 of 110 lessons.
- Research and overlap: [The official Kleinberg–Tardos companion slides](https://www.cs.princeton.edu/~wayne/kleinberg-tardos/pearson/06DynamicProgramming.pdf#page=14), consulted in session 3, are the existing source for weighted scheduling. [The dpvis author documentation](https://dpvis.readthedocs.io/en/latest/examples/wis/) illustrates why predecessor lengths remain live. [Dmitry Babichev's capped scheduling analysis](https://flykiller.github.io/leetcode/1751) illustrates a different endpoint and evaluation order with a count dimension. Both were consulted 2026-12-08. JavaScript Closure patterns provides the single-argument memoization example and retains ownership of closure mechanics. Reuse 06/1.3 fixtures and oracle, 06/1.1 count implementation, and 03/1.1 upper bound.
- Files touched: Added 07/2.5 and its promises. Updated this log.
- Links fixed / added: Linked the existing proof, fixtures, predecessor, independent testing, and memoization owners.
- Verification: Extracted the three reused modules and the lab. Ran them on Node 26.14.0 Linux x64 and matched stdout. Twenty published assertions passed, including the observed overestimate of 19 with a prefix-only key and the corrected value of 17. Compared 2,200 generated workload-and-cap combinations against exhaustive search. Reading a newly written current-budget score during a take failed as expected. Inspected promise coverage, required headings, local links and staged diff.

#### 07/3.1 Overlaps to avoid

- Done: Implemented 07/3.1 and completed domain 07, bringing the track to 52 of 110 lessons.
- Research and overlap: [Sedgewick and Wayne's shortest-path notes](https://algs4.cs.princeton.edu/44sp/) distinguish nonnegative weighted routing from processing an acyclic order. [Unicode segmentation 17.0](https://www.unicode.org/reports/tr29/tr29-47.html) distinguishes grapheme boundaries from equality rules. The published Unicode normalization specification already consulted in session 1 supplies the canonical equivalence contract. JavaScript Functions boundaries calibrates routing learners to an existing owner. Use precise local links for recursion and string units and the track index for the approved graph and text domains.
- Files touched: Added 07/3.1, the domain index entry, and the complete status for domain 07 in the track index. Updated this log.
- Links fixed / added: Linked the recurrence, interval and string-alignment owners, JavaScript string units and the published outline.
- Verification: Ran six route-cost and Unicode assertions on Node 26.14.0 Linux x64 and traced the edit cost under the stated unit contract. Confirmed all nine approved domain lessons are indexed with the required numbered sections. Checked local links throughout the domain and its two ancestor indexes, promise coverage and the staged diff.

#### 08/1.1 Graph Representation and Implicit Neighbors

- Done: Started 08 and implemented 08/1.1, bringing the track to 53 of 110 lessons.
- Research and overlap: [Sedgewick and Wayne's graph notes](https://algs4.cs.princeton.edu/41graph/) compare representation costs and explain model-dependent parallel edges. [Amit Patel's Red Blob Games guide](https://www.redblobgames.com/pathfinding/grids/graphs.html) supplies the implicit-grid neighbor model and contrasts one-way and two-way edges. Consulted both via direct HTTP on 2026-12-08 after web search failed. JavaScript Map operations supplies the API-owner link and examples of workload-driven lookup. Reuse 02/2.3 for build and update trade-offs and Git's ancestry lesson for an existing graph contract.
- Files touched: Added domain 08 index and 08/1.1, linked the domain from the track index, and updated this log.
- Links fixed / added: Linked existing structure-selection, JavaScript Map, Git ancestry and dynamic programming lessons.
- Verification: Ran the extracted script on Node 26.14.0 Linux x64 and matched stdout. Six published assertions passed. Checked 200 generated directed edge lists and all open-cell neighbors on 200 generated grids against direct references. Reversing the direction of stored edges failed as expected. Inspected promise coverage, required headings, local links and staged diff.

#### 08/1.2 Breadth First and Depth First Traversal

- Done: Implemented 08/1.2, bringing the track to 54 of 110 lessons.
- Research and overlap: [Sedgewick and Wayne's graph notes](https://algs4.cs.princeton.edu/41graph/) establish BFS layer order, discover-on-enqueue and retained parents. [Amit Patel's pathfinding article](https://www.redblobgames.com/pathfinding/a-star/introduction.html#breadth-first-search) supplies frontier and witness explanations. Sources consulted on 2026-12-08 via direct HTTP. JavaScript Recursion stacks calibrates the discussion of executing suspended frames. Reuse 02/1.2 for the deque, 05/2.3 for explicit cursors, and 08/1.1 for adjacency contracts.
- Files touched: Added 08/1.2 and its promises. Updated this log.
- Links fixed / added: Linked existing graph representation, ring deque, bounded search and JavaScript stack lessons.
- Verification: Extracted the exact prior RingDeque class and new traversal script, added the specified export, and ran them on Node 26.14.0 Linux x64. Seven published assertions passed and stdout matched. Compared 300 DFS discovery orders with recursive DFS and 1,950 BFS witnesses against independent synchronous hop relaxations. Tested the mentor tie under two neighbor orders. Replacing FIFO removal with LIFO failed on the reordered source fixture as expected. Inspected promise coverage, required headings, local links and staged diff.

#### 08/1.3 Topological Ordering Cycles and Dependency Paths

- Done: Implemented 08/1.3, bringing the track to 55 of 110 lessons.
- Research and overlap: [Sedgewick and Wayne's directed graph notes](https://algs4.cs.princeton.edu/42digraph/) establish active-frame cycle detection and reverse postorder. Their [critical path material](https://algs4.cs.princeton.edu/44sp/) establishes the longest-path model for precedence with unlimited parallelism. Both pages were consulted on 2026-12-08. A direct attempt to check NetworkX's current DAG API timed out and no API claim is made. JavaScript Circular dependencies supplies the existing language-specific boundary. Reuse 08/1.2 for explicit DFS frames and 07/1.1 for dependency order.
- Files touched: Added 08/1.3 and its promises. Updated this log.
- Links fixed / added: Linked previous traversal, recurrence and JavaScript cycle semantics.
- Verification: Ran the extracted script on Node 26.14.0 Linux x64 and matched stdout. Seven published assertions passed. Checked 400 generated graphs against an independent indegree algorithm, validating actual order or cycle edges, and compared scores and witnesses on DAGs against direct path enumeration. Checked the mentor tie. Omitting reversal of the finish list failed as expected. Inspected promise coverage, required headings, local links and staged diff.

#### 08/2.1 Relaxation and Dijkstra

- Done: Implemented 08/2.1, bringing the track to 56 of 110 lessons.
- Research and overlap: [Sedgewick and Wayne](https://algs4.cs.princeton.edu/44sp/) establish relaxation and nonnegative settlement. [University of Washington Bothell's algorithm notes](https://mgav-uwb.github.io/UWB-CSS-343-AU26/textbook/graphs/algo-dijkstra.html) explain lazy stale entries with a full trace. [Chin's heap-entry walkthrough](https://wcchin.github.io/dsa-concepts/dijkstra/) clarifies validation of unreachable edges and the extra space for repeated candidates. Consulted 2026-12-08. JavaScript Promise chaining calibrates step-by-step reasoning. Reuse 02/2.2 for heap implementation and 08/1.2–1.3 for hop paths and acyclic evaluation order.
- Files touched: Added 08/2.1 and the new section in its domain index. Updated this log.
- Links fixed / added: Linked old heap, BFS and dependency order explanations.
- Verification: Extracted the exact heap class and new script, added the specified export, and ran them on Node 26.14.0 Linux x64. Seven assertions passed and stdout matched. Compared 400 graphs with repeated edge relaxation and independently verified 2,584 target distances and edge witnesses. Checked equal parallel costs keep the first edge. Disabling detection of the obsolete larger offers failed the stale count. Inspected promise coverage, required headings, local links and staged diff.

#### 08/2.2 Bellman Ford and Negative Cycles

- Done: Implemented 08/2.2, bringing the track to 57 of 110 lessons.
- Research and overlap: [Erickson's single-source shortest paths chapter](https://courses.grainger.illinois.edu/cs374al1/sp2025/notes/08-sssp.pdf) derives the round bound. [Sedgewick and Wayne](https://algs4.cs.princeton.edu/44sp/) supply the condition for finite answers and contrast single-source detection with an unreachable cycle. Sources consulted on 2026-12-08. JavaScript Promise chaining calibrates tracing the consequences of preserving or altering a propagation step. Reuse 08/2.1 for relaxation and 08/1.3 for acyclic order.
- Files touched: Added 08/2.2 and its promises. Updated this log.
- Links fixed / added: Linked prior Dijkstra and dependency-order explanations.
- Verification: Ran the extracted script on Node 26.14.0 Linux x64 and matched stdout. Four published assertions passed. Checked 400 graphs against independent enumeration of simple paths and simple negative cycles. The mentor's forward and reversed links produced the predicted results. Omitting propagation beyond the initial affected seeds failed on a downstream target. Inspected promise coverage, required headings, local links and staged diff.

#### 08/2.3 All Pairs Paths and Intermediate Vertices

- Done: Implemented 08/2.3, bringing the track to 58 of 110 lessons.
- Research and overlap: [Erickson's all-pairs shortest paths chapter](https://courses.grainger.illinois.edu/cs374al1/sp2025/notes/09-apsp.pdf), downloaded and read on 2026-12-08, establishes the intermediate-vertex recurrence, matrix reuse and negative pair handling. The specialist Floyd–Warshall source was unavailable during this unit. JavaScript Mutating methods calibrates and owns the shared-array reference trap. Reuse 08/2.2 for cycle classification and 08/2.1 for the sparse nonnegative baseline.
- Files touched: Added 08/2.3 and its promises. Updated this log.
- Links fixed / added: Linked single-source algorithms and JavaScript array initialization.
- Verification: Ran the extracted script on Node 26.14.0 Linux x64 and matched stdout. Six published assertions passed. Compared 400 graphs and 10,200 ordered-pair labels with repeated Bellman–Ford. Checked every pair for the mentor's cycle mutation. Interchanging the source and intermediate loops failed on the published chain. Inspected promise coverage, required headings, local links and staged diff.

#### 08/2.4 A Star and Heuristic Conditions

- Done: Implemented 08/2.4, bringing the track to 59 of 110 lessons.
- Research and overlap: [Hart, Nilsson, and Raphael's correction](https://cse.sc.edu/~mgv/csce580sp15/astarHNR1972.pdf) distinguishes admissibility from the no-reopening consequence of consistency. The original paper's scanned pages lacked readable text in this tool. [Amit Patel's interactive article](https://www.redblobgames.com/pathfinding/a-star/introduction.html#astar) connects priority to grid movement and cost. Sources consulted on 2026-12-08. JavaScript Promise chaining calibrates causal traces. Reuse 08/2.1 for heap entries and edge witnesses and 08/1.1 for modeling grid moves.
- Files touched: Added 08/2.4 and its promises. Updated this log.
- Links fixed / added: Linked prior Dijkstra and implicit graph lessons.
- Verification: Extracted the heap, route reconstruction and new script. Ran on Node 26.14.0 Linux x64 and matched stdout. Six published assertions passed. Checked 1,000 routes under consistent and varied admissible estimates against Dijkstra, validating their edge witnesses. Checked the mentor's adjusted costs. A fixed closed-set mutation failed as expected. Inspected promise coverage, required headings, local links and staged diff.

#### 08/2.5 Routing and Dependency Review

- Done: Implemented 08/2.5, bringing the track to 60 of 110 lessons.
- Research and overlap: [University of Washington Bothell's algorithm notes](https://mgav-uwb.github.io/UWB-CSS-343-AU26/textbook/graphs/algo-dijkstra.html) establish labels and edge relaxation. The lab combines tight edges with the BFS argument from [Sedgewick and Wayne's graph notes](https://algs4.cs.princeton.edu/41graph/) and proves the secondary result in place. NetworkX's current hidden-edge example timed out and is not relied on. JavaScript Promise chaining calibrates review by tracing consequences of each stage. Reuse 08/1.2 for minimum hops, 08/2.1 for minimum time and 01/2.4 for explicit secondary ordering.
- Files touched: Added 08/2.5 and its promises. Updated this log.
- Links fixed / added: Linked previous weighted search, graph traversal, dependency and contract lessons.
- Verification: Extracted the three reused modules and the new example, ran them on Node 26.14.0 Linux x64 and matched stdout. Independently checked 500 generated routes and statuses against exhaustive simple open paths. Verified both mentor variants. Applying BFS to all open edges instead of tight ones failed the witness check as expected. Inspected promise coverage, required headings, local links and staged diff.

#### 08/3.1 Overlaps to avoid

- Done: Implemented 08/3.1 and completed domain 08, bringing the track to 61 of 110 lessons.
- Research and overlap: [Sedgewick and Wayne's flow notes](https://algs4.cs.princeton.edu/64maxflow/) establish edge capacities and network-flow questions. The [Git revision manual](https://git-scm.com/docs/gitrevisions) distinguishes selected parents from reachable history. Both consulted 2026-12-08. JavaScript Functions boundaries calibrates owner-specific navigation. Reuse 02 for frontier structures, 08 for routes and dependency paths, and Git for revision mechanics. Route upcoming connectivity and capacity objectives through the track index.
- Files touched: Added 08/3.1 and the domain's final index entry. Marked domain 08 complete in the track index and updated this log.
- Links fixed / added: Linked queue, heap, route, dependency and Git explanations.
- Verification: Ran five independent route, throughput and ancestry assertions on Node 26.14.0 Linux x64. Confirmed nine indexed lessons, their required sections and all local links in the domain and its ancestor indexes. Inspected promise coverage and staged diff.

#### 09/1.1 Disjoint Set Union

- Done: Started 09 and implemented 09/1.1, bringing the track to 62 of 110 lessons.
- Research and overlap: [Sedgewick and Wayne's dynamic connectivity chapter](https://algs4.cs.princeton.edu/15uf/) distinguishes incremental and fully dynamic connectivity. [Princeton's union–find analysis slides](https://www.cs.princeton.edu/~wayne/kleinberg-tardos/pdf/UnionFind-2x2.pdf#page=15) state the Tarjan–van Leeuwen bound for weighting and compression. Consulted 2026-12-08. JavaScript collection performance calibrates workload comparisons without copying engine-specific details. Retain the graph path algorithm in 08/1.2 and use 01/2.2 for amortized terminology.
- Files touched: Added domain 09 index and 09/1.1, linked the domain from the track index and updated this log.
- Links fixed / added: Linked existing graph traversal and amortized analysis explanations.
- Verification: Ran the extracted script on Node 26.14.0 Linux x64 and matched stdout. Eleven published assertions passed. Checked 5,000 mixed steps against independent graph traversal, including observed component sizes and counts, plus the mentor's deletion cases. Dropping size accumulation failed as expected. Inspected promise coverage, required headings, local links and staged diff.

#### 09/1.2 Strongly Connected Components and Condensation

- Done: Implemented 09/1.2, bringing the track to 63 of 110 lessons.
- Research and overlap: [Erickson's DFS chapter](https://courses.grainger.illinois.edu/cs374/fa2022/a/lec/notes/06-dfs.pdf#page=15) and [Princeton directed graphs](https://algs4.cs.princeton.edu/42digraph/) show the symmetric orientation with the transpose first. [The specialist condensation guide](https://cp-algorithms.com/graph/strongly-connected-components.html) establishes the maximum-finish lemma for the original graph first. Consulted on 2026-12-08. JavaScript Circular dependencies supplies a concrete dependency-cycle context and retains language-specific semantics. Use 08/1.3 for finishing frames and 09/1.1 for the undirected connectivity boundary.
- Files touched: Added 09/1.2 and its promises. Updated this log.
- Links fixed / added: Linked existing topological ordering and disjoint-set explanations.
- Verification: Ran the extracted script on Node 26.14.0 Linux x64 and matched stdout. Eight assertions passed. Checked 400 generated graphs by comparing every component relation with mutual reachability and verifying all condensed edges and topological order. Checked both mentor variants. Consuming finish order without reversing it failed as expected. Inspected promise coverage, required headings, local links and staged diff.

#### 09/1.3 Bridges and Articulation Points

- Done: Implemented 09/1.3, bringing the track to 64 of 110 lessons.
- Research and overlap: [Princeton's bridge code](https://algs4.cs.princeton.edu/41graph/Bridge.java.html) establishes the discovery and low-value calculation for its graph model. [The specialist articulation guide](https://cp-algorithms.com/graph/cutpoints.html) supplies the equality and DFS-root conditions. The companion bridge guide timed out. Consulted the available sources on 2026-12-08. JavaScript Recursion stacks calibrates the bounded-depth discussion. Keep DFS frames in 08/1.2 and distinguish insertion-only union–find in 09/1.1. The lab tests parallel edges by identity.
- Files touched: Added 09/1.3 and its promises. Updated this log.
- Links fixed / added: Linked graph traversal and incremental connectivity.
- Verification: Ran the extracted script on Node 26.14.0 Linux x64 and matched stdout. Four published assertions passed. Checked 400 generated multigraphs by recomputing connected components for every separate edge and vertex deletion. Checked both mentor variants. Applying the articulation equality rule to bridges failed as expected. Inspected promise coverage, required headings, local links and staged diff.

#### 09/1.4 Minimum Spanning Forests and Cut Properties

- Done: Implemented 09/1.4, bringing the track to 65 of 110 lessons.
- Research and overlap: [MIT 6.046J minimum spanning tree notes](https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2012/6baf48ebe3babed294c31a907a916e08_MIT6_046JS12_lec03.pdf) support exchange and the two greedy choices. [Erickson's spanning-tree chapter](https://courses.grainger.illinois.edu/cs374al1/sp2025/notes/07-mst.pdf) supplies the forest invariant and weight-tie distinction. Consulted 2026-12-08. JavaScript Reducing and sorting calibrates observable tie order. Reuse 02/2.2 for heap, 09/1.1 for union–find, and 06/1.1 for the prior constructive exchange.
- Files touched: Added 09/1.4 and its promises. Updated this log.
- Links fixed / added: Linked heap, union–find, exchange and weighted route lessons.
- Verification: Extracted the exact prior classes and new script. Ran on Node 26.14.0 Linux x64 and matched stdout. Checked both witnesses on the published disconnected fixture, zero-size inputs and the mentor's weight change. Compared 400 graphs with exhaustive edge subsets and independently validated preservation of connected components, edge counts and total cost. Accepting stale Prim edges failed as expected. Inspected promise coverage, required headings, local links and staged diff.

#### 09/2.1 Residual Networks Maximum Flow and Minimum Cut

- Done: Implemented 09/2.1, bringing the track to 66 of 110 lessons.
- Research and overlap: [Erickson's flow chapter](https://jeffe.cs.illinois.edu/teaching/algorithms/book/10-maxflow.pdf) establishes residual reassignment and the matching cut certificate. [Dalhousie's Edmonds–Karp analysis](https://web.cs.dal.ca/~nzeh/Teaching/4113/book/maxflow/augpath/edmonds_karp.html) and [Furini's lecture](https://fabiofurini.github.io/network-optimization/flows/maximum-flow/the-edmonds-karp-algorithm/) describe shortest residual distances and repeated bottleneck arcs. Consulted 2026-12-08. JavaScript Promise chaining calibrates tracing the consequences of each update. Reuse 08/1.2 for BFS, retaining residual edge identity here.
- Files touched: Added 09/2.1 and the new section in its domain index. Updated this log.
- Links fixed / added: Linked prior BFS and spanning-cut lessons.
- Verification: Ran the extracted script on Node 26.14.0 Linux x64 and matched stdout. Checked the cancellation fixture, separate parallel and reciprocal edges, and zero capacity. Compared 400 random network outcomes with exhaustive cuts and independently checked capacities, conservation and cut equality. Removing reverse updates failed as expected. Inspected promise coverage, required headings, local links and staged diff.

#### 09/2.2 Bipartite Matching and Assignment

- Done: Implemented 09/2.2, bringing the track to 67 of 110 lessons.
- Research and overlap: [The OR-Tools assignment model](https://developers.google.com/optimization/flow/assignment_min_cost_flow) documents a unit-capacity network with pair costs. [MIT 6.854 minimum-cost flow](https://courses.csail.mit.edu/6.854/21/Notes/n10-mincostflow.html) supports the successive-shortest-path invariant. [Dalhousie's lecture](https://web.cs.dal.ca/~nzeh/Teaching/4113/book/mincostflow/successive_shortest_paths/algorithm.html) supplies the broader reduced-cost approach, which is not required in the lab. Consulted 2026-12-08. JavaScript Promise chaining calibrates tracing the consequences of reversal. Reuse 09/2.1 residual mechanics, 08/2.2 signed distances, and 08/2.5 tight-edge recovery.
- Files touched: Added 09/2.2 and its promises. Updated this log.
- Links fixed / added: Linked residual flow, Bellman–Ford, assignment-state and tight-route explanations.
- Verification: Extracted the reused residual and Bellman–Ford modules and ran the lab on Node 26.14.0 Linux x64. Six published assertions passed and stdout matched. Compared 500 rectangular assignment cases with exhaustive matching and independently checked uniqueness, eligibility and cost. Tested the mentor's tie and changed-cost fixture. Charging a positive reverse cost failed the added boundary fixture as expected. Inspected promise coverage, required headings, local links and staged diff.

#### 09/2.3 Selecting the Graph Objective

- Done: Implemented 09/2.3, bringing the track to 68 of 110 lessons.
- Research and overlap: Reused [Sedgewick and Wayne's shortest-path notes](https://algs4.cs.princeton.edu/44sp/), [MIT's spanning-tree lecture](https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2012/6baf48ebe3babed294c31a907a916e08_MIT6_046JS12_lec03.pdf), and [Princeton maximum flow](https://algs4.cs.princeton.edu/64maxflow/) from this session for distinct witnesses. JavaScript collection performance calibrates operation-level comparison. The new fixture compares the three contracts using one shared map without repeating the algorithms.
- Files touched: Added 09/2.3 and its promises. Updated this log.
- Links fixed / added: Linked previous shortest-path, spanning-forest and maximum-flow explanations.
- Verification: Independently enumerated simple paths, three-edge spanning sets and cuts in Python for the worked graph and both mentor variations. Verified published scores 1, 4 and 3, the capacity-only change to 2, and the changed map without the direct link. Inspected promise coverage, required headings, local links and staged diff. The published lesson is a worked comparison without an executable block.

#### 09/3.1 Overlaps to avoid

- Done: Implemented 09/3.1 and completed domain 09, bringing the track to 69 of 110 lessons.
- Research and overlap: [OR-Tools employee scheduling](https://developers.google.com/optimization/scheduling/employee_scheduling) illustrates shared shift constraints. [OR-Tools minimum-cost assignment](https://developers.google.com/optimization/flow/assignment_min_cost_flow) documents a specialized network and the trade-off in expressiveness. Consulted both on 2026-12-08. JavaScript Functions boundaries calibrates owner-specific navigation. Reuse 08 for routing, 06 for exchange, 09 for graph objectives, and the track index for the approved solver domain.
- Files touched: Added 09/3.1 and the domain's last index entry. Marked domain 09 complete in the track index and updated this log.
- Links fixed / added: Linked published routing, graph optimization, exchange and exhaustive-search explanations.
- Verification: Ran three independent worked-fixture and mentor assertions on Node 26.14.0 Linux x64. Confirmed all eight approved domain lessons are indexed with the required numbered sections. Checked all local links on nine domain pages and both ancestor indexes, promise coverage and staged diff.

#### 10/1.1 Text Units Normalization and Offsets

- Done: Started 10 and implemented 10/1.1, bringing the track to 70 of 110 lessons.
- Research and overlap: [Unicode 17 segmentation](https://www.unicode.org/reports/tr29/tr29-47.html) establishes grapheme boundaries, [normalization](https://www.unicode.org/reports/tr15/tr15-57.html) establishes canonical versus compatibility mappings, and [ECMA-402 2026](https://402.ecma-international.org/13.0/) specifies code-unit segment indices. The [TC39 proposal authors' examples](https://github.com/tc39/proposal-intl-segmenter) motivated an offset trace. Consulted 2026-12-08. JavaScript String units and Transforming retain encoding and API ownership. Reuse 07/2.2 for edit cost and specify source offsets here.
- Files touched: Added domain 10 index and its first leaf, linked the new domain in the track index and updated this log.
- Links fixed / added: Linked existing JavaScript representation and normalization and the edit-distance lesson.
- Verification: Ran the extracted script on Node 26.14.0 Linux x64 and observed ICU 78.3 and Unicode 17.0. Nine published assertions passed and stdout matched. Confirmed 64 constructed source-span cases and the shifted mentor offset. Using normalized token length as the source span failed as expected. Inspected promise coverage, required headings, local links and staged diff.

#### 10/1.2 Exact Matching and Prefix Functions

- Done: Implemented 10/1.2, bringing the track to 71 of 110 lessons.
- Research and overlap: [The original KMP paper](https://www.cin.ufpe.br/~paguso/courses/if767/bib/KMP_1977.pdf) establishes exact search without backing up in the text. [Charras and Lecroq's pattern matching notes](https://www-igm.univ-mlv.fr/~lecroq/string/node8.html) illustrate border shifts and use a stronger failure table than the plain prefix table taught here. Consulted 2026-12-08. JavaScript searching and testing retains native API semantics. Reuse 10/1.1 for source units and reflect its distinction between token and raw-text boundaries.
- Files touched: Added 10/1.2 and its promises. Updated this log.
- Links fixed / added: Linked existing text-unit mapping and native search APIs.
- Verification: Ran the extracted script on Node 26.14.0 Linux x64 and matched stdout. Six published assertions passed. Checked 111,166 binary text, pattern and split combinations against direct prefix checks, plus the mentor mismatch and a pretokenized Unicode case. Resetting after a hit failed on an overlap as expected. Inspected promise coverage, required headings, local links and staged diff.

#### 10/1.3 Rolling Hashes and Verified Matches

- Done: Implemented 10/1.3, bringing the track to 72 of 110 lessons.
- Research and overlap: [Princeton's verified Rabin–Karp implementation](https://algs4.cs.princeton.edu/53substring/RabinKarp.java.html) supports the remove-shift-append formula and exact verification. [The specialist prefix-hash guide](https://cp-algorithms.com/string/rabin-karp.html) provides a contrast with candidate-only comparisons. The historical IBM publication listing was inaccessible. Consulted the available resources on 2026-12-08. JavaScript Safe integers calibrates explicit limits. Reuse 10/1.1 for offsets, 10/1.2 for exact search and 02/1.3 for collision and identity terminology.
- Files touched: Added 10/1.3 and its promises. Updated this log.
- Links fixed / added: Linked previous text-unit, exact matching and hash-table lessons.
- Verification: Ran the extracted script on Node 26.14.0 Linux x64 and matched stdout. Five published assertions passed. Checked 500 byte searches against direct byte equality and independently rebuilt BigInt polynomials for every window. Checked the mentor modulus. Accepting equal hashes without validation failed on the deliberate collision. Inspected promise coverage, required headings, local links and staged diff.

#### 10/2.1 Tries and Multi Pattern Search

- Done: Implemented 10/2.1, bringing the track to 73 of 110 lessons.
- Research and overlap: [The specialist Aho–Corasick guide](https://cp-algorithms.com/string/aho_corasick.html) supports breadth-first failure construction and links to terminal suffixes. The original paper's DOI did not open. Consulted the available guide on 2026-12-08. JavaScript Map operations retains API ownership. Reuse 10/1.2 for single-pattern fallback and 10/1.1 for token ranges. The sparse implementation accounts for fallback during construction rather than using a dense table bound.
- Files touched: Added 10/2.1 and the repeated-queries section in the domain index. Updated this log.
- Links fixed / added: Linked previous prefix matching, sparse hash lookup and source-offset lessons.
- Verification: Ran the extracted script on Node 26.14.0 Linux x64 and matched stdout. Six published assertions passed. Checked 500 dictionary and text pairs against direct suffix matching at each end, including whole-prefix probes. Checked the mentor's nested patterns. Dropping terminal suffix links failed as expected. Inspected promise coverage, required headings, local links and staged diff.

#### 10/2.2 Suffix Arrays and Substring Queries

- Done: Implemented 10/2.2, bringing the track to 74 of 110 lessons.
- Research and overlap: [Manber and Myers's original suffix-array paper](https://publications.mpi-cbg.de/Manber_1993_5474.pdf) establishes a sort-and-search index, contiguous query intervals and the role of adjacent common prefixes. [The specialist suffix-array guide](https://cp-algorithms.com/string/suffix-array.html) supplies the alternative rank-doubling and LCP construction discussion. Consulted 2026-12-08. JavaScript Reducing and sorting calibrates explicit observable order. Reuse 03/1.1 for binary boundaries and 04/2.4 for amortizing a repeated-query build.
- Files touched: Added 10/2.2 and its promises. Updated this log.
- Links fixed / added: Linked previous binary search, exact matching and range index lessons.
- Verification: Extracted the prior boundary helper and new script. Ran on Node 26.14.0 Linux x64 and matched stdout. Eight assertions passed. Checked 500 suffix and LCP arrays with an independent materialized reference, compared 5,000 queries using direct prefix checks and verified the mentor queries. Replacing the upper-bound comparison with the lower-bound predicate failed as expected. Inspected promise coverage, required headings, local links and staged diff.

#### 10/3.1 Overlaps to avoid

- Done: Implemented 10/3.1 and completed domain 10, bringing the track to 75 of 110 lessons.
- Research and overlap: Reuse the published JavaScript String boundaries and regular-expression search lessons for the benchmark and API contract, the existing Git changed-path lesson for a concrete probabilistic filter, and the published edit-distance lab for score semantics. The [Unicode units evidence](https://www.unicode.org/reports/tr29/tr29-47.html) consulted in this domain informs the literal comparison unit. Use the track index for upcoming randomized summaries.
- Files touched: Added 10/3.1 and the domain's last index entry. Marked domain 10 complete in the track index and updated this log.
- Links fixed / added: Linked JavaScript regex, dynamic programming, Git filter, and existing text-search lessons.
- Verification: Ran eight independent literal, regex and edit-score checks on Node 26.14.0 Linux x64 using the exact prior alignment declaration. Confirmed all six approved domain lessons are indexed with the required numbered sections. Checked local links throughout the domain and its two ancestor indexes, promise coverage and staged diff.

#### 11/1.1 GCD Modular Arithmetic and Repeated Squaring

- Done: Started 11 and implemented 11/1.1, bringing the track to 76 of 110 lessons.
- Research and overlap: [University of Washington's modular arithmetic notes](https://courses.cs.washington.edu/courses/cse311/20sp/lectures/lecture15.html) explain Bézout and repeated squaring. [MIT 6.042J](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/a03580fed17b49e312157151e4a8602d_MIT6_042JF10_rec05_sol.pdf) anchors factoring out reduced powers. [The binary exponentiation specialist guide](https://cp-algorithms.com/algebra/binary-exp.html) compares iterative and recursive forms. Consulted 2026-12-08. JavaScript Safe integers retains runtime representation, while 01/1.3 owns proof terminology and 10/1.3 owns the rolling-hash application.
- Files touched: Added domain 11, its first leaf, and track navigation. Updated this log.
- Links fixed / added: Linked previous proof, numeric representation and rolling-hash lessons.
- Verification: Ran the extracted script on Node 26.14.0 Linux x64 and matched stdout. Ten published assertions passed. Checked 2,601 signed GCD and Bézout cases and 738 inverse and power combinations against direct references, including the mentor modulus and rejected arithmetic parameters. Reversing the odd-bit condition failed as expected. Inspected promise coverage, required headings, local links and staged diff.

#### 11/1.2 Sieves Prime Queries and Bit Representations

- Done: Implemented 11/1.2, bringing the track to 77 of 110 lessons.
- Research and overlap: [The specialist sieve guide](https://cp-algorithms.com/algebra/sieve-of-eratosthenes.html) establishes the squared starting multiple and prime harmonic bound. [Walisch's primesieve design notes](https://github.com/kimwalisch/primesieve/blob/master/doc/ALGORITHMS.md) supply a real segmented and packed implementation, without transferring its performance claims to this lab. Consulted 2026-12-08. JavaScript TypedArray explains the storage primitive; 07/2.3 supplies the whole-mask width boundary.
- Files touched: Added 11/1.2 and its promises. Updated this log.
- Links fixed / added: Linked previous subset masks and JavaScript typed arrays.
- Verification: Ran the extracted script on Node 26.14.0 Linux x64 and matched stdout. Checked 33,153 in-range queries at all limits 0 through 256 against trial division and checked each byte count and the wide-shift example. Omitting the final square-root factor failed the inclusive square assertion. Inspected promise coverage, required headings, local links and staged diff.

#### 11/2.1 Orientation Segment Intersection and Boundaries

- Done: Implemented 11/2.1, bringing the track to 78 of 110 lessons.
- Research and overlap: [Shewchuk's robust predicates](https://www.cs.cmu.edu/~quake/robust.html) establish determinant sign failures and adaptive exact reasoning. [CGAL orientation](https://doc.cgal.org/latest/Kernel_23/group__orientation__grp.html) establishes the Cartesian left-turn and collinearity conventions. Consulted 2026-12-08. JavaScript Safe integers calibrates the observable arithmetic failure and remains the owner of representation. Reuse 01/1.1 for inclusive boundary contracts.
- Files touched: Added 11/2.1 and the new geometry section. Updated this log.
- Links fixed / added: Linked numeric representation and input contracts.
- Verification: Ran the extracted script on Node 26.14.0 Linux x64 and matched stdout. Nine assertions passed, including Number zero versus exact determinant one. Checked 1,500 pairs against an exact parametric reference, confirmed symmetry after reversing endpoints or swapping segments, and checked three mentor cases. Removing the collinear bounding check failed as expected. Inspected promise coverage, required headings, local links and staged diff.

#### 11/2.2 Convex Hull and Degenerate Inputs

- Done: Implemented 11/2.2, bringing the track to 79 of 110 lessons.
- Research and overlap: [Carleton computational geometry notes](https://people.scs.carleton.ca/~michiel/lecturenotes/ALGGEOM/convexhull.pdf) establish the chained hull scan and lexicographic extremes. [DGtal hull documentation](https://www.dgtal.org/doc/2.2/moduleHull2D.html) documents Andrew's method in a real geometry library. [The specialist convex-hull guide](https://cp-algorithms.com/geometry/convex-hull.html) highlights the output-policy difference for collinear cases. Consulted 2026-12-08. JavaScript Reducing and sorting calibrates lexicographic ties. Reuse 11/2.1 for exact orientation and 03/1.3 for comparator reasoning.
- Files touched: Added 11/2.2 and its promises. Updated this log.
- Links fixed / added: Linked orientation and order contracts.
- Verification: Extracted the prior exact turn functions and the hull script, then ran them on Node 26.14.0 Linux x64 and matched stdout. Six assertions passed. Checked 500 generated hulls against independent gift wrapping and independently validated supporting sides for nondegenerate hulls. Keeping collinear points with a strict pop condition failed as expected. Inspected promise coverage, required headings, local links and staged diff.

#### 11/2.3 Sweep Line and Event Ordering

- Done: Implemented 11/2.3, bringing the track to 80 of 110 lessons.
- Research and overlap: [Erickson's Klee measure note](https://jeffe.web.engr.illinois.edu/open/klee.html) establishes the static sweep and dynamic extension boundary. [The specialist interval union guide](https://cp-algorithms.com/geometry/length-of-segments-union.html) supports the active-gap invariant. Consulted 2026-12-08. JavaScript Promise chaining calibrates tracing the consequences of changing update order. Reuse 04/2.1 for discrete deltas and 06/1.1 for half-open scheduling; own runtime-independent point-versus-gap semantics here.
- Files touched: Added 11/2.3 and its promises. Updated this log.
- Links fixed / added: Linked discrete range updates and interval scheduling.
- Verification: Ran the extracted script on Node 26.14.0 Linux x64 and matched stdout. Five assertions passed. Checked 1,000 generated interval-policy results against direct point and open-unit-gap coverage and verified the mentor variants. Applying after-ends counting to the closed case failed as expected. Inspected promise coverage, required headings, local links and staged diff.

#### 11/3.1 Overlaps to avoid

- Done: Implemented 11/3.1 and completed domain 11, bringing the track to 81 of 110 lessons.
- Research and overlap: Reuse the published coordinate compression and interval scheduling lessons for rank order and endpoint inclusion. [Erickson's Klee measure note](https://jeffe.web.engr.illinois.edu/open/klee.html), read in this session, distinguishes continuous union measure and dynamic indexing. [Shewchuk's predicates](https://www.cs.cmu.edu/~quake/robust.html) support the exact sign boundary while JavaScript Safe integers retains ownership of numeric representation. JavaScript Functions boundaries calibrates owner-specific navigation.
- Files touched: Added 11/3.1 and the domain's last index entry. Marked domain 11 complete in the track index and updated this log.
- Links fixed / added: Linked published range structures, numeric bounds, scheduling and geometry owners.
- Verification: Ran five checks of original and compressed interval lengths and the mentor variants on Node 26.14.0 Linux x64 using the exact prior sweep function. Confirmed all six domain lessons are indexed with the required numbered sections. Checked local links throughout the domain and its two ancestor indexes, promise coverage and staged diff.

#### 12/1.1 Decision Problems Witnesses and Complexity Classes

- Done: Started 12 and implemented 12/1.1, bringing the track to 82 of 110 lessons.
- Research and overlap: [MIT 6.046J complexity recitation](https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/1dee182d301235b901119a0ff57f05e2_MIT6_046JS15_Recitation8.pdf) and [Illinois's NP-hardness lecture](https://courses.grainger.illinois.edu/CS374AL1/fa2026/lectures/NP-hardness.html) establish the classes, certificate and graph example. Consulted 2026-12-08. JavaScript Promise chaining calibrates tracing the consequences of changing one condition. Use 01/1.2 for reference reasoning and 07/2.1 for encoded size versus numeric parameters.
- Files touched: Added domain 12 and its first leaf, registered domain navigation and updated this log.
- Links fixed / added: Linked previous enumeration and input-length explanations.
- Verification: Ran the extracted script on Node 26.14.0 Linux x64 and matched stdout. Seven assertions passed. Checked 400 minimum cover sizes against independent-set complements and verified edge coverage and unique IDs. Checked the mentor's two-edge graph. Requiring both ends of each edge failed as expected. Inspected promise coverage, required headings, local links and staged diff.

#### 12/1.2 Reductions and Restricting the Problem

- Done: Implemented 12/1.2, bringing the track to 83 of 110 lessons.
- Research and overlap: [Illinois's reduction lecture](https://courses.grainger.illinois.edu/CS374AL1/fa2026/lectures/karp-reductions.html) establishes the clique, independent set and cover transformations. [Chalmers algorithms notes](https://www.cse.chalmers.se/edu/year/2018/course/TIN093_Algorithms_LP1/alg8-2018.pdf) provide the same witness correspondence. Consulted 2026-12-08. JavaScript Promise chaining calibrates tracing the consequences of changing one step. Reuse 12/1.1 for cover verification and 07/2.4 for exact independent set on trees.
- Files touched: Added 12/1.2 and its promises. Updated this log.
- Links fixed / added: Linked budget verification and the restricted tree-state solver.
- Verification: Extracted the prior cover and tree modules and ran the new example on Node 26.14.0 Linux x64. Six assertions passed and stdout matched. Compared 400 graphs across all admissible budgets to direct clique enumeration and 400 rooted tree covers to exhaustive cover search. Verified the mentor path and witness. Keeping the original budget instead of complementing it failed as expected. Inspected promise coverage, required headings, local links and staged diff.

#### 12/1.3 Parameterized Exact Vertex Cover

- Done: Implemented revision 2 addition 12/1.3, bringing the track to 84 of 110 lessons.
- Research and overlap: [MIT 6.854 fixed parameter tractability](https://courses.csail.mit.edu/6.854/21/Notes/n22-fixedparam.html) derives endpoint branching. [Dalhousie's fixed-parameter notes](https://web.cs.dal.ca/~nzeh/Teaching/4113/book/coping_with_np_hardness/fpt.html) state the input-size and parameter separation. Consulted 2026-12-08. JavaScript Recursion stacks calibrates explicit active depth. Reuse 05/2.1 for search restoration and 12/1.1 for certificates.
- Files touched: Added 12/1.3 and its promises. Updated this log.
- Links fixed / added: Linked previous backtracking and cover verification.
- Verification: Extracted the prior cover reference and new script. Ran on Node 26.14.0 Linux x64 and matched stdout. Six assertions passed, including a 10,000-edge star. Checked 400 graphs across all admissible budgets against exhaustive cover answers, confirmed each witness and call bound, and checked both mentor budgets. Trying only the first endpoint failed as expected. Inspected promise coverage, required headings, local links and staged diff.

#### 12/2.1 Approximation Ratios and Counterexamples

- Done: Implemented 12/2.1, bringing the track to 85 of 110 lessons.
- Research and overlap: [MIT 6.046J](https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/a4a7f356ba3e65a00ad2bdcfed6e0f35_MIT6_046JS15_lec17.pdf#page=2) and [David Mount's approximation lecture](https://www.cs.umd.edu/class/spring2025/cmsc451-0101/Lects/lect20-apx-vc-tsp.pdf#page=3) establish the disjoint-edges lower bound and maximal-matching construction. Consulted 2026-12-08. JavaScript Holes versus undefined calibrates paired examples that differ in one condition. Reuse 12/1.1 and 12/1.3 for exact cover checks and 09/2.2 for the maximum-matching distinction.
- Files touched: Added 12/2.1 and its promises. Updated this log.
- Links fixed / added: Linked previous parameterized cover and matching lessons.
- Verification: Extracted the prior cover reference and new script. Ran on Node 26.14.0 Linux x64 and matched stdout. Twelve assertions passed. Checked 400 graphs for feasible covers, disjoint lower bounds and the proved ratio against exhaustive search. Confirmed the weighted and mentor counterexamples. Selecting only one endpoint per matched edge failed as expected. Inspected promise coverage, required headings, local links and staged diff.

#### 12/2.2 Integer Models Relaxations and Bounds

- Done: Implemented 12/2.2, bringing the track to 86 of 110 lessons.
- Research and overlap: [MIT 6.854 relaxation notes](https://people.csail.mit.edu/moitra/docs/6854lec14.pdf) establish the fractional triangle. [MIT approximation notes](https://courses.csail.mit.edu/6.854/21/Notes/n20-approx.html) connect the bound to weighted vertex cover. Consulted 2026-12-08. JavaScript Safe integers calibrates exact scaled arithmetic. Reuse 12/2.1 for matching-based lower bounds and 05/2.2 for pruning with bounds.
- Files touched: Added 12/2.2 and its promises. Updated this log.
- Links fixed / added: Linked previous approximation and bound-driven search.
- Verification: Ran the extracted script on Node 26.14.0 Linux x64 and matched stdout. Six assertions passed. Checked 216 weighted triangles across candidate and multiplier vectors against explicit inequalities and checked the mentor's weighted certificate. Ignoring vertex multiplier capacities failed as expected. Inspected promise coverage, required headings, local links and staged diff. No external solver was needed for this certificate example.

#### 12/2.3 Exact Approximate and Heuristic Solver Review

- Done: Implemented 12/2.3, bringing the track to 87 of 110 lessons.
- Research and overlap: [The official OR-Tools CP-SAT status guide](https://developers.google.com/optimization/cp/cp_solver) distinguishes feasible, optimal, infeasible and cutoff cases. [MIT 6.854 fixed-parameter notes](https://courses.csail.mit.edu/6.854/21/Notes/n22-fixedparam.html) support the reused endpoint branches. Consulted 2026-12-08. JavaScript Microbenchmark traps calibrates the distinction between deterministic control-flow checks and measurement. Reuse 12/1.3 and 12/2.1 for search and bounds respectively.
- Files touched: Added 12/2.3 and its promises. Updated this log.
- Links fixed / added: Linked previous cover checks, approximation, branching and relaxed bounds.
- Verification: Ran the prior modules and extracted lab on Node 26.14.0 Linux x64 and matched stdout. Six published assertions passed. Checked 400 graphs under three synthetic budgets against exhaustive optima and separately verified the witness and lower bound in each case. Checked the mentor's two bounds and exercised the default monotonic clock once. Reporting the incumbent as a cutoff lower bound failed as expected. Inspected promise coverage, required headings, local links and staged diff. No wall-clock comparison was performed.

#### 12/3.1 Overlaps to avoid

- Done: Implemented 12/3.1 and completed domain 12, bringing the track to 88 of 110 lessons.
- Research and overlap: Reuse the published pruning, knapsack and graph-model lessons for their respective proofs. [MIT 6.854 relaxation notes](https://people.csail.mit.edu/moitra/docs/6854lec14.pdf) and the [OR-Tools CP-SAT status guide](https://developers.google.com/optimization/cp/cp_solver), consulted in this domain, support the bounds and status distinction. JavaScript Functions boundaries calibrates owner-specific navigation.
- Files touched: Added 12/3.1 and the domain's last index entry. Marked domain 12 complete in the track index and updated this log.
- Links fixed / added: Linked published pruning, numeric capacity, matching, reductions, flow and solver evidence owners.
- Verification: Ran six cover, certificate and weighted variation assertions on Node 26.14.0 Linux x64 with extracted prior checkers. Confirmed all seven domain lessons are indexed with the required numbered sections. Checked local links throughout the domain and its two ancestor indexes, promise coverage and staged diff.

#### 13/1.1 Random Choices Expected Work and Failure Probability

- Done: Started 13 and implemented 13/1.1, bringing the track to 89 of 110 lessons.
- Research and overlap: [Pishro-Nik's geometric distribution lesson](https://www.probabilitycourse.com/chapter3/3_1_5_special_discrete_distr.php) establishes the independent tail and mean. [Lemire's modulo reduction note](https://lemire.me/blog/2016/06/27/a-fast-alternative-to-the-modulo-reduction/) establishes the rejection trade-off. Consulted 2026-12-08. JavaScript Randomness gives the existing source and integer-draw context; the lesson uses it for calibration and teaches the different policies for an exhausted probe budget. Reuse 01/2.2 for expected-cost terminology.
- Files touched: Added domain 13 and its first leaf, registered domain navigation and updated this log.
- Links fixed / added: Linked previous expected analysis and JavaScript random APIs.
- Verification: Ran the extracted script on Node 26.14.0 Linux x64 and matched stdout. Seven assertions passed. Checked seven additional boundary and probability assertions, the cap-zero case, and the equal preimage counts at all 256 sizes in a reduced word model. Omitting rejection failed the published excess-word case. Inspected promise coverage, required headings, local links and staged diff.

#### 13/1.2 Fisher Yates and Reservoir Sampling

- Done: Implemented 13/1.2, bringing the track to 90 of 110 lessons.
- Research and overlap: [Vitter's Algorithm R](https://ittc.ku.edu/~jsv/Papers/Vit85.Reservoir.pdf#page=3) and [Princeton's Knuth shuffle guide](https://www.cs.princeton.edu/courses/archive/spring19/cos226/lectures/study/21ElementarySorts.html) establish the update and shrinking range. Consulted 2026-12-08. JavaScript Randomness retains random API ownership. Follow its paired examples and build on 13/1.1 for draws and 03/1.3 for comparator contracts.
- Files touched: Added 13/1.2 and its promises. Updated this log.
- Links fixed / added: Linked the previous random-index and comparison order lessons.
- Verification: Ran the extracted script on Node 26.14.0 Linux x64 and matched stdout. Six published assertions passed. Enumerated all six three-item shuffle histories and all 12 four-item reservoir histories, with each two-item subset observed twice. Checked repeated values and invalid sample size. Excluding the last eligible reservoir slot failed as expected. Inspected promise coverage, required headings, local links and staged diff.

#### 13/2.1 Streaming Contracts and Exact Baselines

- Done: Implemented 13/2.1, bringing the track to 91 of 110 lessons.
- Research and overlap: [Dean and Ghemawat's combiner example](https://research.google.com/archive/mapreduce-osdi04.pdf#page=8) establishes partitioned exact word counts and the role of associativity. Consulted 2026-12-08. JavaScript Microbenchmark traps calibrates the optional timing mode. Reuse 01/2.4 for partitioned ties and 03/2.4 for the final bounded-ranking alternative.
- Files touched: Added 13/2.1 and the new section in the domain index. Updated this log.
- Links fixed / added: Linked previous top k, tie policy and JavaScript benchmark lessons.
- Verification: Ran the extracted script on Node 26.14.0 Linux x64 and matched stdout. Ten published assertions passed. Checked 325 split and ranking cases against direct occurrence counts and reproduced the top-local counterexample. Overwriting instead of adding counts failed as expected. The optional local measurements were 6.61/0.03 ms and 11.47/4.58 ms for counting/ranking at 10 and 10,000 keys respectively, one observation per workload. Inspected promise coverage, required headings, local links and staged diff.

#### 13/2.2 Bloom Filters and Approximate Membership

- Done: Implemented 13/2.2, bringing the track to 92 of 110 lessons.
- Research and overlap: [Bloom's paper](https://courses.cs.washington.edu/courses/csep521/21wi/readings/bloom_cacm.pdf) establishes the allowable false positive trade-off. [Git commit-graph format](https://git-scm.com/docs/commit-graph-format) shows an applied negative prefilter. Consulted 2026-12-08. JavaScript Holes versus undefined calibrates tracing the evidence behind two outcomes. Reuse 02/1.3 for exact identity and 13/2.1 for contrasting additive merge.
- Files touched: Added 13/2.2 and its promises. Updated this log.
- Links fixed / added: Linked previous hash table, streaming baseline and Git changed-path lessons.
- Verification: Ran the extracted script on Node 26.14.0 Linux x64 and matched stdout. Observed 8 and 1,893 positives among 5,000 known-absent keys in the two configurations. Checked 2,100 inserted-key queries at seven bit widths, all seven OR representations and both mentor bit masks. Toggling instead of setting failed as expected. Inspected promise coverage, required headings, local links and staged diff.

#### 13/2.3 Count Min and Heavy Hitter Candidates

- Done: Implemented 13/2.3, bringing the track to 93 of 110 lessons.
- Research and overlap: [Cormode and Muthukrishnan](https://www.cs.ox.ac.uk/people/graham.cormode/pubs/papers/cm-full.pdf) establish the point-query and hash assumptions. [Misra and Gries](https://www.cs.utexas.edu/~misra/scannedPdf.dir/FindRepeatedElements.pdf#page=4) establish cancellation of distinct occurrences. Consulted 2026-12-08. JavaScript Promise chaining calibrates causal traces. Reuse 13/2.2 for the lab mixer, 13/2.1 for exact counts and 01/2.2 for aggregate cost.
- Files touched: Added 13/2.3 and its promises. Updated this log.
- Links fixed / added: Linked previous Bloom, exact-counting and expected-cost lessons.
- Verification: Ran the prior hash module and extracted example on Node 26.14.0 Linux x64 and matched stdout. Checked 16,383 exhaustive stream and slot combinations against direct counts, including the strict recall threshold and one-sided estimate. Checked the mentor trace and the published absent-key collision. Returning zero in place of the row minimum failed as expected. Inspected promise coverage, required headings, local links and staged diff.

#### 13/2.4 HyperLogLog and Distinct Counts

- Done: Implemented 13/2.4, bringing the track to 94 of 110 lessons.
- Research and overlap: [Flajolet and coauthors](https://dmtcs.episciences.org/3545/pdf) establish the bit partition, original estimate, correction and typical relative error. [Heule, Nunkesser and Hall](https://static.googleusercontent.com/media/research.google.com/en//pubs/archive/40671.pdf) establish the motivation for wider hashes and production bias handling. Consulted 2026-12-08. JavaScript Safe integers calibrates the discussion of word width. Reuse 13/2.2 for the lab mixer and 13/2.1 for the occurrence contract.
- Files touched: Added 13/2.4 and its promises. Updated this log.
- Links fixed / added: Linked previous Bloom, exact-counting and bit representation lessons.
- Verification: Ran the prior hash module and extracted example on Node 26.14.0 Linux x64 and matched both seeded estimates against the published exact count of 12,000. Checked 40,000 register updates across four precisions against a binary-string reference, plus empty, one-key, mismatch and mentor cases. Adding registers instead of taking their maxima failed as expected. Inspected promise coverage, required headings, local links and staged diff.

#### 13/2.5 Quantile Sketches and Rank Error

- Done: Implemented 13/2.5, bringing the track to 95 of 110 lessons.
- Research and overlap: [Karnin, Lang and Liberty](https://arxiv.org/abs/1603.05346) establish normalized rank error and randomized compaction. [Apache DataSketches](https://datasketches.apache.org/docs/KLL/KLLSketch.html) illustrates a documented KLL implementation and query contract. Consulted 2026-12-08. JavaScript Holes versus undefined calibrates adjacent cases with one changed condition. Reuse 13/1.1 and 13/1.2 for replay and sampling and 03 for boundaries and exact selection.
- Files touched: Added 13/2.5 and its promises. Updated this log.
- Links fixed / added: Linked previous probe, reservoir, selection and boundary-owner lessons.
- Verification: Ran the prior modules and extracted example on Node 26.14.0 Linux x64 and matched stdout. Verified the gap counterexample and tie interval, compared 100 seed pairs before and after the monotone value shift and checked 1,275 tied-rank endpoints independently. A one-based indexing mutation failed as expected. Inspected promise coverage, required headings, local links and staged diff.

#### 13/3.1 Overlaps to avoid

- Done: Implemented 13/3.1 and completed domain 13, bringing the track to 96 of 110 lessons.
- Research and overlap: Reuse the published identity, text verification and sketch lessons for their guarantees. [Apache Beam's guide](https://beam.apache.org/documentation/programming-guide/#watermarks-and-late-data), consulted 2026-12-08, connects exact results to input admission. JavaScript Functions boundaries calibrates owner-specific navigation.
- Files touched: Added 13/3.1 and the domain's last index entry. Marked domain 13 complete in the track index and updated this log.
- Links fixed / added: Linked published exact lookup, string verification, summaries and the production outline.
- Verification: Ran four independent occurrence, distinct-count and replay assertions on Node 26.14.0 Linux x64. Confirmed all eight domain lessons are indexed with the required numbered sections. Checked local links throughout the domain and its two ancestor indexes, promise coverage and staged diff.

#### 14/1.1 External Sorting and K Way Merge

- Done: Started 14 and implemented 14/1.1, bringing the track to 97 of 110 lessons.
- Research and overlap: [PostgreSQL tuplesort notes](https://doxygen.postgresql.org/tuplesort_8c_source.html) establish runs, balanced merging and buffer locality. Consulted 2026-12-08. JavaScript Reducing and sorting calibrates observable stable ties. Reuse 02/2.2 for the heap and 03/2.1 for merging mechanics.
- Files touched: Added domain 14 and its first leaf, registered domain navigation and updated this log.
- Links fixed / added: Linked previous heap, sort and order contracts.
- Verification: Ran the prior heap and extracted script on Node 26.14.0 Linux x64 and matched stdout. Checked 24 real file sorts with an independent grouping oracle, including duplicate keys and UTF-8 records crossing multiple chunks. Checked empty, source and sink failure paths and temporary directory cleanup. Reversing the stable secondary key failed as expected. Inspected promise coverage, required headings, local links and staged diff.

#### 14/1.2 Locality Block Access and Search Indexes

- Done: Implemented 14/1.2, bringing the track to 98 of 110 lessons.
- Research and overlap: [Morin's B-tree analysis](https://opendatastructures.org/ods-java/14_2_B_Trees.html) explains page fan-out and depth. [PostgreSQL index maintenance](https://www.postgresql.org/docs/current/indexes-intro.html) identifies the update cost. Consulted 2026-12-08. SQLite's page timed out in this unit. JavaScript collection performance calibrates the workload comparison. Reuse 02/2.1 for ordered trees, 03/1.1 for boundaries and 14/1.1 for sorting beyond memory.
- Files touched: Added 14/1.2 and its promises. Updated this log.
- Links fixed / added: Linked previous balanced tree, external sorting and boundary lessons.
- Verification: Ran the extracted script on Node 26.14.0 Linux x64 and matched stdout. Checked 54 page layouts, including empty inputs, reversed layouts, misses and separator keys, against direct record search. Verified modeled page and mentor crossover counts. Excluding equality at separators failed as expected. Inspected promise coverage, required headings, local links and staged diff. Page visits are simulated.

#### 14/1.3 Online Decisions and Cache Policies

- Done: Implemented 14/1.3, bringing the track to 99 of 110 lessons.
- Research and overlap: [Roughgarden's paging lecture](https://theory.stanford.edu/~tim/f09/l2.pdf#page=2) states the offline theorem and distinguishes it from recency. Consulted 2026-12-08. JavaScript Map operations calibrates the ordered update trace and retains API ownership. Reuse 06/1.1 for exchange and 14/1.2 for the block transfer model.
- Files touched: Added 14/1.3 and its promises. Updated this log.
- Links fixed / added: Linked previous block locality, exchange and JavaScript Map lessons.
- Verification: Ran the extracted script on Node 26.14.0 Linux x64 and matched stdout. Six published assertions passed. Checked 4,372 trace and capacity combinations against exhaustive offline eviction and an independent online order list. Skipping recency updates failed the mentor fixture. Inspected promise coverage, required headings, local links and staged diff.

#### 14/1.4 Parallel Work Span and Merge Costs

- Done: Implemented 14/1.4, bringing the track to 100 of 110 lessons.
- Research and overlap: [CMU's work and span notes](https://www.cs.cmu.edu/afs/cs/academic/class/15210-f13/www/lectures/lecture02.pdf#page=9) and [reduction contract](https://www.cs.cmu.edu/~15210-s26/cppdocs/algorithms.html#aggregation) establish the cost and algebraic assumptions. [Node 26.14.0 worker messaging](https://nodejs.org/dist/v26.14.0/docs/api/worker_threads.html#portpostmessagevalue-transferlist) supplies the runtime ownership example. Consulted 2026-12-08. JavaScript Promise chaining calibrates causal traces. Reuse 01/2.4 for partitioned correctness and 05/1.1 for work by layer.
- Files touched: Added 14/1.4 and its promises. Updated this log.
- Links fixed / added: Linked previous recurrences, partitioned ties and locality.
- Verification: Ran the extracted script on Node 26.14.0 Linux x64 and matched stdout. Checked 400 chunk layouts against exact sums and a dependency-layer reference. Checked both mentor spans and floating-point regrouping. Adding sibling spans failed as expected. Inspected promise coverage, required headings, local links and staged diff. Dependency costs are modeled, with no worker timing claim.

#### 14/2.1 Reproducible Benchmarks and Crossover Points

- Done: Implemented 14/2.1, bringing the track to 101 of 110 lessons.
- Research and overlap: [Node 26.14.0 process resource usage](https://nodejs.org/dist/v26.14.0/docs/api/process.html#processresourceusage) specifies the maxRSS counter. Consulted 2026-12-08. JavaScript Microbenchmark traps calibrates warmup, result consumption and variation. Reuse 02/2.3 and 14/1.2 for workload and build trade-offs. V8's timing article timed out in this unit and supplies no claim.
- Files touched: Added 14/2.1 and the evaluate-and-ship section in the domain index. Updated this log.
- Links fixed / added: Linked previous operation mixes, page transfer crossover and JavaScript benchmarking.
- Verification: Ran the smoke script and eight independently expected result vectors on Node 26.14.0 Linux x64 and matched stdout. Inverting indexed answers failed as expected. Ran all 120 child trials, verified every output vector and recorded sampled medians, ranges and process peak RSS on an Intel Core i5-8400. For the larger far-or-miss workload, 64 and 128 probes bracketed a median advantage reversal. Inspected promise coverage, required headings, local links and staged diff.

#### 14/2.2 Bounded Processing Cancellation and Ordering

- Done: Implemented 14/2.2, bringing the track to 102 of 110 lessons.
- Research and overlap: [Apache Beam's watermark and late data guide](https://beam.apache.org/documentation/programming-guide/#watermarks-and-late-data) establishes the distinction between event time and progress. [Node 26.14.0 AbortSignal documentation](https://nodejs.org/dist/v26.14.0/docs/api/globals.html#class-abortsignal) establishes cooperative signal state. Consulted 2026-12-08. JavaScript Promise chaining calibrates awaited ordering. Reuse 13/2.1 for multiplicity, 04/1.1 for half-open windows and 05/2.3 for incomplete status.
- Files touched: Added 14/2.2 and its promises. Updated this log.
- Links fixed / added: Linked previous streaming counts, moving windows and bounded search.
- Verification: Ran the extracted script on Node 26.14.0 Linux x64 and matched stdout. Checked 100 reordered streams against independent fixed-window grouping. Checked the mentor budget, pre-aborted iterator, regressing watermark, source closure and exact watermark endpoint. Treating an event exactly at a closed window's end test as still admissible failed as expected. Inspected promise coverage, required headings, local links and staged diff.

#### 14/2.3 Safe Substitution and Regression Evidence

- Done: Implemented 14/2.3, bringing the track to 103 of 110 lessons.
- Research and overlap: [Google's canary evaluation guidance](https://sre.google/workbook/canarying-releases/), consulted 2026-12-08, connects a limited rollout to observing failure and resource signals. Reuse 01/2.3 for differential tests, 14/2.1 for equal-output benchmark evidence, and 14/2.2 for cutoff semantics. JavaScript Map operations calibrates observable equality and presence cases.
- Files touched: Added 14/2.3 and its promises. Updated this log.
- Links fixed / added: Linked previous testing, benchmarks and bounded processing lessons.
- Verification: Ran the extracted script on Node 26.14.0 Linux x64 and matched stdout. Checked 1,800 snapshot and budget combinations against independent first-ID lookup and bound calculations. Observed the first/last ID mismatch, the seven fallback comparisons and conservative refusal. Permitting an overwrite failed as expected. Inspected promise coverage, required headings, local links and staged diff.

#### 14/3.1 Overlaps to avoid

- Done: Implemented 14/3.1 and completed domain 14, bringing the track to 104 of 110 lessons.
- Research and overlap: Reuse the published merge and sketch contracts and the [PostgreSQL tuplesort notes](https://doxygen.postgresql.org/tuplesort_8c_source.html) consulted in this domain for buffer and pass distinctions. JavaScript Profiling and Measuring memory retain runtime instrumentation ownership. JavaScript Functions boundaries calibrates owner-specific navigation.
- Files touched: Added 14/3.1 and the domain's last index entry. Marked domain 14 complete in the track index and updated this log.
- Links fixed / added: Linked previous merge, sketches, bounded processing, benchmarking, substitution and JavaScript diagnostics.
- Verification: Independently checked five temporary-traffic totals for the original and skewed runs using a Python layer model. Confirmed all eight domain lessons are indexed with the required numbered sections. Checked local links throughout the domain and its two ancestor indexes, promise coverage and staged diff.

#### 15/1.1 Planner Contract and Exhaustive Reference

- Done: Started 15 and implemented 15/1.1, bringing the track to 105 of 110 lessons.
- Research and overlap: [Princeton's critical-path model](https://algs4.cs.princeton.edu/44sp/) establishes the precedence-only finish. Consulted 2026-12-08. The OR-Tools scheduling page returned 403 during this unit; use the approved fixed-window model and existing matching lesson for the separate assignment contract. JavaScript Promise chaining calibrates causal tracing. Reuse 01/1.2 for the oracle role, 05/2.1 for exhaustive search and 08/1.3 for paths and cycle evidence.
- Files touched: Added domain 15 and its first leaf, registered domain navigation and updated this log.
- Links fixed / added: Linked previous reference, backtracking and dependency lessons.
- Verification: Ran the extracted script on Node 26.14.0 Linux x64 and matched stdout. Six published assertions passed. Checked 192 tiny eligibility matrices and widths against exhaustive edge subsets and verified both mentor widths and the oracle cap. Allowing repeated workers failed the published witness. Inspected promise coverage, required headings, local links and staged diff.

#### 15/1.2 Planner Algorithms and Changing Requirements

- Done: Implemented 15/1.2, bringing the track to 106 of 110 lessons.
- Research and overlap: [Princeton's maximum flow notes](https://algs4.cs.princeton.edu/64maxflow/) establish the matching reduction. [OR-Tools' minimum-cost assignment model](https://developers.google.com/optimization/flow/assignment_min_cost_flow) documents pair cost and capacity. Consulted 2026-12-08. JavaScript Promise chaining calibrates causal example traces. Reuse 08/1.3, 09/2.1, 09/2.2 and 15/1.1 declarations.
- Files touched: Added 15/1.2 and its promises. Updated this log.
- Links fixed / added: Linked previous dependency, flow, assignment and lower-bound lessons and the capstone reference.
- Verification: Ran the prior modules and extracted example on Node 26.14.0 Linux x64 and matched stdout. Checked 300 generated assignments against the tiny oracle, shuffled input order, and compared dependency lower bounds with an independent forward calculation. Checked empty, missing prerequisite and both cost examples. Ignoring skills failed the published witness case. Inspected promise coverage, required headings, local links and staged diff.

#### 15/1.3 Planner Verification and Workload Evidence

- Done: Implemented 15/1.3, bringing the track to 107 of 110 lessons.
- Research and overlap: [Node 26.14.0 performance hooks](https://nodejs.org/dist/v26.14.0/docs/api/perf_hooks.html#performancenow) establishes the elapsed clock. Use the already consulted OR-Tools CP-SAT status model and published 12/2.3 bounds for the cutoff distinction. JavaScript benchmark traps calibrates evidence claims. Reuse 01/2.3, 14/2.1 and the two earlier planner modules.
- Files touched: Added 15/1.3 and its promises. Updated this log.
- Links fixed / added: Linked previous testing, benchmarks, cutoff and planner lessons.
- Verification: Ran the prior modules and extracted lab on Node 26.14.0 Linux x64 and matched stdout. Checked all 64 small eligibility graphs against the oracle and verified witnesses independently. Checked dense known optima at 16, 64 and 128 jobs, four sparse variants, exact and one-below pair caps and cycle certificates. Ignoring duplicate workers failed as expected. Measured five dense samples per size with medians 0.51, 4.36 and 18.95 ms on the recorded host. Inspected promise coverage, required headings, local links and staged diff.

#### 15/2.1 Algorithm Design Review and Interview Reasoning

- Done: Implemented 15/2.1, bringing the track to 108 of 110 lessons.
- Research and overlap: [Goemans's matching notes](https://math.mit.edu/~goemans/18433S13/matching-notes.pdf#page=3), consulted 2026-12-08, establish augmentation and recovery. JavaScript Promise chaining calibrates causal explanation. Reuse 06/1.3, 09/2.2, 12/2.1 and the capstone fixture for greedy claims, augmentations and evidence.
- Files touched: Added 15/2.1 and the teach-and-review section in the domain index. Updated this log.
- Links fixed / added: Linked previous greedy counterexamples, matching, approximation and capstone verification.
- Verification: Ran the prior modules and extracted lab on Node 26.14.0 Linux x64 and matched stdout. Checked 512 small eligibility graphs with the exact reference, independently validated every greedy witness and the half-optimum bound, and checked the equal-degree mentor case. Reversing the tested first-fit order failed the recorded counterexample. Measured nine repetitions per method on the dense fixture and observed 0.054 ms and 23.388 ms medians with identical answers. Inspected promise coverage, required headings, local links and staged diff.

#### 15/2.2 Mentor Assessment and Transfer

- Done: Implemented 15/2.2, bringing the track to 109 of 110 lessons.
- Research and overlap: [Erickson's interval measure discussion](https://jeffe.cs.illinois.edu/open/klee.html) establishes the static sweep and update distinction. [Carnegie Mellon's assessment guidance](https://www.cmu.edu/teaching/assessment/basics/alignment.html) distinguishes transfer tasks from recall. Consulted 2026-12-08. Reuse 11/2.3, 10/1.2, 13/2.5 and 14/2.2 as technical owners. The revision 2 level assessments supply progression, with original fixtures and feedback.
- Files touched: Added 15/2.2 and its promises. Updated this log.
- Links fixed / added: Linked previous spatial, text, summary and ordering lessons.
- Verification: Independently checked seven spatial fixtures in Python, including duplicate replay, adjacent ends, moved start and stretched coordinates, and both pattern match vectors. Inspected promise coverage, required headings, local links and staged diff. The published unit is a worked assessment without an executable block.

#### 15/3.1 Overlaps to avoid

- Done: Implemented 15/3.1 and completed domain 15, bringing the track to 110 of 110 lessons.
- Research and overlap: Reuse the published dependency, matching, cutoff and benchmark guides for their respective decisions. [Git bisect documentation](https://git-scm.com/docs/git-bisect), consulted 2026-12-08, establishes reproducible revision diagnosis. JavaScript Functions boundaries calibrates owner-specific navigation, and the existing testing and profiling guides own tool usage.
- Files touched: Added 15/3.1 and the domain's last index entry. Marked the track and final domain complete in their ancestor indexes and aligned the status labels for previously completed domains 05–06. Updated this log.
- Links fixed / added: Linked published algorithm, capstone, Git and JavaScript tool owners.
- Verification: Ran the previous planner modules and checked the worker shortage, changed widths, available pairs, witnesses and unchanged lower bound on Node 26.14.0 Linux x64. Confirmed all six domain lessons and all 110 track leaves are indexed, required headings appear in order and all checked local links resolve. Inspected promise coverage and staged diff.
