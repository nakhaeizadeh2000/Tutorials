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

[Back to Algorithm Design](<../README.md>)
