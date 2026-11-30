# Undo Recovery and Interrupted Work

Choose repairs from the state to preserve, then verify what actually changed.
Distinguish file corrections, recorded-history corrections and recovery evidence.
Complete [branches and integration](<../03 Branches Merges Conflicts and Worktrees/README.md>)
first. This domain is in progress; only implemented lessons are listed.

## 1. Working-tree corrections

### [1.1. Restore and unstage selected contents](<sections/1. Working-tree corrections/1.1. Restore and unstage selected contents.md>)

1. **Choose the source and destination before restoring a path:** Predict which selected state changes and which remains.
2. **Unstage one file while retaining its later edit and another selection:** Verify a path-limited preparation correction.
3. **Replace only the intended working or prepared contents:** Recover a tracked deletion and select an earlier file without moving the branch.

### [1.2. Preview cleanup and protect untracked work](<sections/1. Working-tree corrections/1.2. Preview cleanup and protect untracked work.md>)

1. **Distinguish untracked cleanup from tracked-file restoration:** Identify why ignored or untracked inputs may still need preservation.
2. **Preview each candidate set before choosing a bounded deletion:** Compare ordinary, ignored-inclusive and ignored-only scopes in a disposable fixture.
3. **Verify preservation and understand what a preview cannot guarantee:** Keep a tracked edit, draft and local settings while removing only approved output paths.

## 2. Recorded-history corrections

### [2.1. Reset modes and their preservation boundaries](<sections/2. Recorded-history corrections/2.1. Reset modes and their preservation boundaries.md>)

1. **Separate moving the current branch from path-limited index correction:** Verify distinct reset forms before choosing a repair.
2. **Predict all destinations instead of treating reset modes as synonyms:** Compare observed soft, mixed and hard state tables.
3. **Preserve a recovery reference and account for unrecorded limits:** Inspect ORIG_HEAD, a retained branch and an untracked obstruction overwritten by hard reset.

[← Back to Git and GitHub](<../README.md>)
