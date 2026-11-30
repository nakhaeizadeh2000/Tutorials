# History Editing and Patch Workflows

Revise and transfer a change series while preserving its purpose and recovery
evidence. Complete [remote collaboration](<../05 Remotes Authentication and Distributed Collaboration/README.md>)
first, especially the distinction between ordinary integration and coordinated
replacement of published history. This domain is complete for the track's
initial baseline. Its execution evidence covers local series and patch workflows.

## 1. Replay and relocation

### [1.1. Rebase selected changes onto a new base](<sections/1. Replay and relocation/1.1. Rebase selected changes onto a new base.md>)

1. **Identify the series, new base and preserved original references:** Trace replacement commits without implying mutation of the originals.
2. **Resolve replay conflicts using the operation's actual sides:** Inspect base/current/replayed contents and verify the rebuilt result.
3. **Distinguish skipped equivalents, newly empty changes and intentional empty records:** Compare drop, keep, stop and explicit reapplication under the merge backend.

### [1.2. Rebase onto and preserve graph intent](<sections/1. Replay and relocation/1.2. Rebase onto and preserve graph intent.md>)

1. **Separate the old selection boundary from the new destination:** Relocate an independent stacked topic while excluding its ancestor topic's changes.
2. **Choose whether to flatten or recreate the selected merge structure:** Compare parents and fixture contents while retaining the original graph.
3. **Inspect other branch names before enabling automatic reference updates:** Verify middle/alias movements and the checked-out worktree exclusion.

## 2. Preparing a change series

### [2.1. Amend and interactive rebase](<sections/2. Preparing a change series/2.1. Amend and interactive rebase.md>)

1. **Amend the current tip using an intentional selected snapshot:** Verify replacement contents, parent, author and message with the original still named.
2. **Choose an interactive boundary and a dependency-aware replay plan:** Reorder, reword, drop and stop for editing through a reproducible real todo.
3. **Verify the revised series and choose whether rewriting is appropriate:** Inspect exact records and retained originals before considering separate publication.

### [2.2. Split squash fixup and autosquash](<sections/2. Preparing a change series/2.2. Split squash fixup and autosquash.md>)

1. **Split a mixed commit without losing its unrecorded remainder:** Detect a broken selected boundary and record two checked purposes.
2. **Combine related corrections while retaining the reason for the result:** Exercise real fixup/squash markers and autosquash with checks at retained boundaries.
3. **Choose content and message fixups explicitly and verify the boundaries:** Explain marker semantics, rationale retention and the limits of final-tree equality.

### [2.3. Review revised series with range-diff](<sections/2. Preparing a change series/2.3. Review revised series with range-diff.md>)

1. **Compare versions of a series rather than only their final snapshots:** Select actual bases and interpret heuristic correspondence.
2. **Expose an unintended intermediate change despite equal final trees:** Verify boundary behavior and compare an intentional trailer-only revision.
3. **Use correspondence as a review aid and retain independent evidence:** Interpret markers and review limits without parsing human output as a stable protocol.

## 3. Transferring changes

### [3.1. Cherry-pick and backport individual changes](<sections/3. Transferring changes/3.1. Cherry-pick and backport individual changes.md>)

1. **Select the source change and inspect its target dependencies:** Expose a cleanly applied caller change that lacks its helper.
2. **Resolve target-specific conflicts and document the source honestly:** Preserve the maintenance contract while verifying ancestry and provenance limits.
3. **Handle repeated and empty changes with an explicit decision:** Exercise stop/skip, drop, keep and intentional empty-marker transfer.

### [3.2. Apply patches and preserve commit metadata with am](<sections/3. Transferring changes/3.2. Apply patches and preserve commit metadata with am.md>)

1. **Choose file-change application or commit-series transfer deliberately:** Compare raw apply/index recording with author-preserving mailbox application.
2. **Inspect a stopped mailbox application before retrying or resolving it:** Exercise pending-patch inspection, three-way retry, abort and documented target adaptation.
3. **Review patch contents and provenance before treating transfer as acceptance:** Distinguish supplied metadata, complete graph transfer and executable trust.

## 4. History-editing assessment

### [4.1. Rework a reviewed feature and backport a fix](<sections/4. History-editing assessment/4.1. Rework a reviewed feature and backport a fix.md>)

1. **Turn feedback into a target series and maintenance contract:** Retain originals and define separate proposal/maintenance acceptance criteria.
2. **Rebuild the proposal and verify its retained boundaries:** Fold the correction, compare distinct bases and document actual old-to-new mappings.
3. **Backport only the required purpose and defend the rewrite decision:** Preserve maintenance behavior and justify replacement versus a follow-up commit.

## 5. Overlaps to avoid

### [5.1. Boundaries of history editing](<sections/5. Overlaps to avoid/5.1. Boundaries of history editing.md>)

1. **Route series corrections to the precise operation and verification owner:** Distinguish retained originals, selection, revised records and transfer artifacts.
2. **Separate local preparation from publication, release policy and whole-repository operations:** Choose the required collaboration/recovery evidence without expanding a local rewrite claim.
3. **Explain a revised-series handoff without discarding useful evidence:** Interpret matching final trees, a rejected shared update and unverified maintenance attribution.

[← Back to Git and GitHub](<../README.md>)
