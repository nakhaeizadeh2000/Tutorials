# Branches Merges Conflicts and Worktrees

Develop independent changes, combine their histories and verify their behavior.
Then use separate working trees to manage concurrent tasks. Complete the
[deliberate-changes domain](<../02 Deliberate Changes and Reviewable Commits/README.md>)
first. This domain is in progress; only implemented lessons are listed.

## 1. Branch state

### [1.1. Create switch rename and delete branches](<sections/1. Branch state/1.1. Create switch rename and delete branches.md>)

1. **Create a name and select the branch that should advance:** Verify only the selected branch moves on an ordinary commit.
2. **Handle switching refusal without discarding the edit:** Preserve a conflicting local proposal on a deliberately created branch.
3. **Rename and delete local names with an explicit retention check:** Inspect ancestry and understand the upstream used by deletion safeguards.
4. **Preview upstream-aware cleanup on the current baseline:** Exercise Git 2.56 cleanup eligibility and a retained-branch exemption.

### [1.2. Detached and unborn HEAD in practice](<sections/1. Branch state/1.2. Detached and unborn HEAD in practice.md>)

1. **Distinguish a branch awaiting its first commit from a detached checkout:** Query the selected name and existing revision separately.
2. **Preserve a detached experiment before leaving it:** Name the new tip while verifying main remains unchanged.
3. **Start an independent root without confusing it with erasure:** Inspect orphan checkout and parentless recording while retaining the original history.

[← Back to Git and GitHub](<../README.md>)
