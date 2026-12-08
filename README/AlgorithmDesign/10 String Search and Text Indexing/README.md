# String Search and Text Indexing

Choose comparison units and offset semantics, then decide when
to scan a sequence or preprocess it for repeated queries.
Build on [search and ordering](<../03 Search Sorting and Selection/README.md>)
and [JavaScript string units](<../../JavaScript/11 Strings and Regular Expressions/sections/1. String model/1.2. Indexing length and iteration code units vs code points vs graphemes.md>).

## 1. One or several patterns

### [1.1. Text Units Normalization and Offsets](<sections/1. One or several patterns/1.1. Text Units Normalization and Offsets.md>)

1. **Choose the comparison unit for the contract.** Distinguish bytes, UTF-16 units, code points and grapheme clusters.
2. **Attach original spans to normalized tokens.** Preserve source coordinates while comparing canonical equivalents.
3. **Run a comparison and slice the original string.** Expose why normalized indices can split an original grapheme.

### [1.2. Exact Matching and Prefix Functions](<sections/1. One or several patterns/1.2. Exact Matching and Prefix Functions.md>)

1. **Find the proper prefix that can be reused.** Derive border lengths and the fallback table.
2. **Carry the same invariant across chunks.** Preserve overlapping matches and global token positions.
3. **Run a direct scan and compare every hit.** Verify the prefix matcher on multiple chunk splits.

### [1.3. Rolling Hashes and Verified Matches](<sections/1. One or several patterns/1.3. Rolling Hashes and Verified Matches.md>)

1. **Update a polynomial fingerprint in constant work.** Remove the outgoing byte and append the incoming one.
2. **Verify the candidates and observe a collision.** Check actual bytes before reporting a match.
3. **Run a byte search with explicit arithmetic limits.** Verify overlaps, byte offsets and chosen numeric bounds.

## 2. Repeated queries

### [2.1. Tries and Multi Pattern Search](<sections/2. Repeated queries/2.1. Tries and Multi Pattern Search.md>)

1. **Share the dictionary prefixes.** Distinguish a trie prefix from a complete pattern.
2. **Follow failure links and report terminal suffixes.** Recover overlapping and nested matches in one scan.
3. **Run a prefix query and a multi-pattern scan.** Verify suffix outputs, duplicate IDs and token ranges.

### [2.2. Suffix Arrays and Substring Queries](<sections/2. Repeated queries/2.2. Suffix Arrays and Substring Queries.md>)

1. **Sort positions by the suffixes they name.** Interpret order and common prefix lengths without storing suffix copies.
2. **Use two boundaries to find the match block.** Return the original offsets that share the requested prefix.
3. **Run a suffix index and inspect its query order.** Verify results and judge whether repeated queries justify a build.

## 3. Overlaps to avoid

### [3.1. Overlaps to avoid](<sections/3. Overlaps to avoid/3.1. Overlaps to avoid.md>)

1. **Find the owner of the match rule.** Route text representation, literal matching, regular expressions, edits and filter guarantees.
2. **Run a contract comparison on the same tokens.** Contrast literal, pattern and distance results as the input changes.

[Back to Algorithm Design](<../README.md>)
