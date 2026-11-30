# Deliberate Changes and Reviewable Commits

Select the files and contents that belong to a change, inspect the proposed
snapshot and leave an understandable record for a reviewer. Complete the
[foundations domain](<../01 Foundations and a Reproducible Git Environment/README.md>)
first. This domain is in progress; only implemented lessons are listed.

## 1. Selecting project contents

### [1.1. Tracked untracked ignored and removed paths](<sections/1. Selecting project contents/1.1. Tracked untracked ignored and removed paths.md>)

1. **Inspect membership rather than infer it from file existence:** Identify index entries, untracked paths and the absence of empty directories from a snapshot.
2. **Stage renames and removals deliberately:** Observe a rename and distinguish deleting a working file from removing only its index entry.
3. **Distinguish shell expansion from Git pathspec matching:** Predict the scope of quoted and unquoted patterns before selecting files.

### [1.2. Ignore rules and troubleshooting](<sections/1. Selecting project contents/1.2. Ignore rules and troubleshooting.md>)

1. **Put an exclusion in the scope that owns it:** Choose shared project rules, local exclusions or user defaults deliberately.
2. **Explain matching rules and directory exceptions:** Repair a negation that fails because its parent directory is excluded.
3. **Diagnose a rule and stop tracking deliberately:** Find the matching source, inspect tracked-file policy and preserve working contents while selecting a removal.

[← Back to Git and GitHub](<../README.md>)
