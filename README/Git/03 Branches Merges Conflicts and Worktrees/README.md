# Branches Merges Conflicts and Worktrees

Develop independent changes, combine their histories and verify their behavior.
Then use separate working trees to manage concurrent tasks. Complete the
[deliberate-changes domain](<../02 Deliberate Changes and Reviewable Commits/README.md>)
first. All nine lessons in this domain are complete.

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

## 2. Integrating histories

### [2.1. Fast-forward and merge commits](<sections/2. Integrating histories/2.1. Fast-forward and merge commits.md>)

1. **Advance to an existing descendant when a fast-forward is sufficient:** Verify integration without inventing a new merge record.
2. **Join diverged histories and inspect the parent order:** Diagnose fast-forward refusal and check target/source ancestry and combined contents.
3. **Choose a visible integration boundary from the review contract:** Compare explicit graph policies and the limits of pre-commit stopping.

### [2.2. Resolve content and path conflicts](<sections/2. Integrating histories/2.2. Resolve content and path conflicts.md>)

1. **Inspect the three versions and choose continue or abort:** Diagnose a stopped merge and verify a clean-start abort.
2. **Stage an intended resolution and finish the pending merge:** Exercise marker-aware staging and inspect the recorded agreement and parents.
3. **Resolve existence and rename disagreements as a resulting tree:** Retain the intended content and destinations through modify/delete and rename/rename conflicts.

### [2.3. Verify semantic integration and reuse resolutions](<sections/2. Integrating histories/2.3. Verify semantic integration and reuse resolutions.md>)

1. **Test the combined contract even after a clean textual merge:** Reproduce a new caller's runtime failure and verify the repaired interaction.
2. **Reuse a recorded resolution while retaining a review step:** Distinguish rerere's working result from an explicitly selected resolution.
3. **Distinguish a whole strategy from a conflicting-hunk preference:** Verify the different resulting trees of -s ours and -X ours.

## 3. Concurrent checkouts

### [3.1. Worktree lifecycle and shared state](<sections/3. Concurrent checkouts/3.1. Worktree lifecycle and shared state.md>)

1. **Create separate working files and indexes around shared history:** Verify independent prepared/working contents and immediately visible local commits.
2. **Respect branch ownership and preserve unfinished contents:** Observe same-branch and dirty-removal refusals.
3. **Move and remove checkouts without confusing their retained records:** Exercise locking, supported relocation and cleanup while retaining the topic branch.

### [3.2. Worktree configuration and interruption workflow](<sections/3. Concurrent checkouts/3.2. Worktree configuration and interruption workflow.md>)

1. **Choose a recorded hotfix base while preserving the unfinished index:** Record an urgent correction without changing the feature's staged or working contents.
2. **Set an actual worktree override and inspect its effective origin:** Compare shared local defaults with extension-enabled worktree configuration.
3. **Distinguish location conditions from worktree overrides and finish cleanly:** Exercise a current location-based include and preserve the recorded hotfix for integration.

## 4. Applied synthesis

### [4.1. Integrate a feature while delivering a hotfix](<sections/4. Applied synthesis/4.1. Integrate a feature while delivering a hotfix.md>)

1. **Plan the target and preservation evidence before changing state:** Choose recorded bases and retain staged, unstaged and untracked feature work.
2. **Integrate the urgent correction and resolve the feature by purpose:** Combine requirements through an inspected conflict and execute the resulting program.
3. **Explain the resulting history and remaining local work:** Verify ordered parents, clean test context and an honest local handoff using the assessment rubric.

## 5. Overlaps to avoid

### [5.1. Boundaries of branches and integration](<sections/5. Overlaps to avoid/5.1. Boundaries of branches and integration.md>)

1. **Return to the operational explanation that owns the state:** Navigate precise branch, conflict and worktree owners.
2. **Separate integration from undo, replay and team policy:** Identify the next workflow without confusing ancestry with behavior or delivery.
3. **Narrow a cleanup request from the evidence it supplies:** Preserve unfinished work and distinguish old-revision checks from current integration evidence.

[← Back to Git and GitHub](<../README.md>)
