# History Editing and Patch Workflows

Revise and transfer a change series while preserving its purpose and recovery
evidence. Complete [remote collaboration](<../05 Remotes Authentication and Distributed Collaboration/README.md>)
first, especially the distinction between ordinary integration and coordinated
replacement of published history. This domain is in progress; only existing
lessons are linked below.

## 1. Replay and relocation

### [1.1. Rebase selected changes onto a new base](<sections/1. Replay and relocation/1.1. Rebase selected changes onto a new base.md>)

1. **Identify the series, new base and preserved original references:** Trace replacement commits without implying mutation of the originals.
2. **Resolve replay conflicts using the operation's actual sides:** Inspect base/current/replayed contents and verify the rebuilt result.
3. **Distinguish skipped equivalents, newly empty changes and intentional empty records:** Compare drop, keep, stop and explicit reapplication under the merge backend.

### [1.2. Rebase onto and preserve graph intent](<sections/1. Replay and relocation/1.2. Rebase onto and preserve graph intent.md>)

1. **Separate the old selection boundary from the new destination:** Relocate an independent stacked topic while excluding its ancestor topic's changes.
2. **Choose whether to flatten or recreate the selected merge structure:** Compare parents and fixture contents while retaining the original graph.
3. **Inspect other branch names before enabling automatic reference updates:** Verify middle/alias movements and the checked-out worktree exclusion.

[← Back to Git and GitHub](<../README.md>)
