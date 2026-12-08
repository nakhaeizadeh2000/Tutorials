# Arithmetic Algorithms and Computational Geometry

Use exact arithmetic, explicit bounds and geometric
predicates to justify integer and spatial algorithms.
Build on [correctness and cost](<../01 Problem Modeling Correctness and Cost/README.md>)
and [search and ordering](<../03 Search Sorting and Selection/README.md>).

## 1. Integer computation

### [1.1. GCD Modular Arithmetic and Repeated Squaring](<sections/1. Integer computation/1.1. GCD Modular Arithmetic and Repeated Squaring.md>)

1. **Preserve the common divisors through a remainder.** Prove Euclid's update and its termination.
2. **Recover an inverse only when one exists.** Track Bézout coefficients and check the coprimality rule.
3. **Square the base and halve the exponent.** Derive modular exponentiation from the exponent bits and verify exact arithmetic.

### [1.2. Sieves Prime Queries and Bit Representations](<sections/1. Integer computation/1.2. Sieves Prime Queries and Bit Representations.md>)

1. **Find composites through their smallest factors.** Explain trial division and the squared starting multiple.
2. **Store one mark per bit.** Keep bit masks within a byte and preserve larger indices with arithmetic.
3. **Run a bounded table and compare it with trial division.** Check zero, one, queries at the limit and packed storage.

## 2. Geometry and sweeps

### [2.1. Orientation Segment Intersection and Boundaries](<sections/2. Geometry and sweeps/2.1. Orientation Segment Intersection and Boundaries.md>)

1. **Use a determinant to classify a turn.** Observe a rounded result on exactly represented coordinates.
2. **Separate strict crossing from boundary contact.** Handle closed endpoints, collinear overlap and point segments.
3. **Run exact integer predicates and the rounded failure.** Check the geometry with BigInt and compare the Number result.

### [2.2. Convex Hull and Degenerate Inputs](<sections/2. Geometry and sweeps/2.2. Convex Hull and Degenerate Inputs.md>)

1. **Fix the output when there is no polygon.** Handle duplicate, collinear, empty and two-point inputs.
2. **Maintain an outside chain with a stack.** Derive the monotone-chain pop rule from orientation.
3. **Run a hull with duplicates and collinear points.** Return corner vertices and check boundary policy.

### [2.3. Sweep Line and Event Ordering](<sections/2. Geometry and sweeps/2.3. Sweep Line and Event Ordering.md>)

1. **Accumulate length only between events.** Count each covered gap once.
2. **Decide which count applies at a tied coordinate.** Distinguish closed and half-open peaks.
3. **Run a touching example under both policies.** Verify overlap, point intervals and disjoint gaps.

## 3. Overlaps to avoid

### [3.1. Overlaps to avoid](<sections/3. Overlaps to avoid/3.1. Overlaps to avoid.md>)

1. **Find the lesson that owns the unresolved choice.** Separate precision, predicates, indexing and scheduling.
2. **Trace what changes when endpoints become ranks.** Preserve event order without losing metric lengths.

[Back to Algorithm Design](<../README.md>)
