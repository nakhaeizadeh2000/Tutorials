# Problem Modeling, Correctness, and Cost

Start by turning a request into a contract that someone else can test. This
domain develops the tools you will use throughout the track to check a solution,
explain why it works, and count the work it performs. You should be comfortable
with JavaScript functions, loops, and arrays.

## 1. From request to executable contract

### [1.1. Inputs Outputs Constraints and Ties](<sections/1. From request to executable contract/1.1. Inputs Outputs Constraints and Ties.md>)

1. **Write a checkable contract.** Specify valid inputs, equality, output, and empty behavior for a ranking problem.
2. **Turn policy into code.** Use a scan and targeted tests to distinguish two ways of resolving equal scores.
3. **Transform an optimization question.** Check a candidate daily workload limit and explain how a feasible split witnesses feasibility.

### [1.2. Brute Force Baselines and Oracles](<sections/1. From request to executable contract/1.2. Brute Force Baselines and Oracles.md>)

1. **Enumerate the candidates.** Derive a baseline from a pair-selection contract and explain which index pairs it visits.
2. **Count the work.** Derive the number of pair checks and see how a match changes the count.
3. **Use a reference to check another implementation.** Detect a valid pair that breaks a deterministic tie policy and identify where the reference is trustworthy.

### [1.3. Invariants Termination and Induction](<sections/1. From request to executable contract/1.3. Invariants Termination and Induction.md>)

1. **Describe the processed prefix.** Derive an invariant for finding the first time a running total reaches a target.
2. **Prove the exit and the progress.** Show why returning an index or reporting absence satisfies the contract, and verify an off-by-one failure.
3. **Prove a recursive result by induction.** Connect the empty case and a smaller prefix to the result on a longer prefix.

## 2. Analysis and verification

### [2.1. Time Space and Asymptotic Bounds](<sections/2. Analysis and verification/2.1. Time Space and Asymptotic Bounds.md>)

1. **Derive a growth bound.** Connect exact counts to upper, lower, and tight bounds under a stated cost model.
2. **Count repeated halving.** Derive a logarithmic round count and explain how the input parameter affects its meaning.
3. **Account for retained data.** Analyze two independent input dimensions and distinguish working storage, returned output, and stack frames.

### [2.2. Worst Case Expected and Amortized Work](<sections/2. Analysis and verification/2.2. Worst Case Expected and Amortized Work.md>)

1. **Name what varies.** Distinguish the maximum work over allowed inputs from the expected work under a probability model.
2. **Bound a sequence.** Count staged and flushed records over mixed operations and explain why an individual operation can still be expensive.
3. **Choose the guarantee for the workload.** Use the batch example to reason about per-call latency and throughput separately.

### [2.3. Boundary Property and Differential Tests](<sections/2. Analysis and verification/2.3. Boundary Property and Differential Tests.md>)

1. **Pick cases from the contract.** Turn empty, equality, last-position, and signed-input boundaries into expected results.
2. **Compare implementations and check a property.** Exercise every input in a tiny range and replay larger generated cases from a seed.
3. **Preserve a small reproducible failure.** Reduce a counterexample without losing the mismatch and keep it as a regression fixture.

### [2.4. Contract and Cost Review](<sections/2. Analysis and verification/2.4. Contract and Cost Review.md>)

1. **Find which rule an optimization lost.** Reproduce the incorrect winner when partitioned scores tie and results arrive in a different order.
2. **Preserve enough information to combine results.** Use a global ordinal in both local selection and final selection, then justify discarding the other records.
3. **Review counts against the workload.** Count scored comparisons, tie comparisons, and records sent to the final chooser.

## 3. Overlaps to avoid

### [3.1. Overlaps to avoid](<sections/3. Overlaps to avoid/3.1. Overlaps to avoid.md>)

1. **Find the source of a disagreement.** Separate a contract question from a language representation or execution question.
2. **Choose evidence that answers the question.** Route assertions, operation counts, and runtime measurements to the lessons that explain what each can show.

[Back to Algorithm Design](<../README.md>)
