# Greedy Algorithms and Proofs

Make a local decision that preserves an optimum, then test the assumptions
that make the decision safe. Bring the proof techniques from
[Problem Modeling, Correctness, and Cost](<../01 Problem Modeling Correctness and Cost/README.md>)
and the ordering rules from
[Search, Sorting, and Selection](<../03 Search Sorting and Selection/README.md>).

## 1. Why a choice is safe

### [1.1. Interval Scheduling and the Exchange Argument](<sections/1. Why a choice is safe/1.1. Interval Scheduling and the Exchange Argument.md>)

1. **Define compatibility and the objective.** Interpret touching endpoints and distinguish the number of bookings from their durations.
2. **Make the exchange.** Replace the first booking of an optimum with the earliest finisher and prove the rest still fits.
3. **Implement and test the selection.** Recover booked identifiers, keep deterministic ties, and inspect empty and touching cases.

### [1.2. Staying Ahead and Optimal Merge Patterns](<sections/1. Why a choice is safe/1.2. Staying Ahead and Optimal Merge Patterns.md>)

1. **Compare aligned prefixes.** Prove that the greedy slot index stays at or ahead of every feasible assignment at each job.
2. **Exchange and contract a merge pair.** Derive weighted depth and show why the two smallest files can be merged first.
3. **Run and price both designs.** Implement the ordered scan and reuse the heap for a complete merge plan.

### [1.3. Greedy Failure and Constrained Choices](<sections/1. Why a choice is safe/1.3. Greedy Failure and Constrained Choices.md>)

1. **Find a distinguishing input.** Show where the largest coin and highest single booking value lose to a combination.
2. **Change the objective while holding feasibility fixed.** Solve both versions of two interval fixtures.
3. **Test a claimed guarantee independently.** Check exact coin counts and compatible subsets with exhaustive references.

## 2. Overlaps to avoid

### [2.1. Overlaps to avoid](<sections/2. Overlaps to avoid/2.1. Overlaps to avoid.md>)

1. **Identify the objective before choosing a proof.** Route weighted intervals, spanning trees and approximation guarantees to their domains.
2. **Compare two graph objectives on a single instance.** Show how the best route changes while the cheapest way to connect every site stays the same.

[Back to Algorithm Design](<../README.md>)
