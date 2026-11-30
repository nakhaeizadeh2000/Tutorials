# Remotes Authentication and Distributed Collaboration

Follow references and intended updates across several repositories. Learn transfer,
integration races and access diagnosis before hosted review. Complete
[local recovery](<../04 Undo Recovery and Interrupted Work/README.md>) first.
This domain is in progress; only implemented lessons are listed.

## 1. Repository relationships

### [1.1. Clone remote URLs and tracking configuration](<sections/1. Repository relationships/1.1. Clone remote URLs and tracking configuration.md>)

1. **Construct independent clones around an explicit repository destination:** Build two clones and a bare remote without requiring a hosting account.
2. **Distinguish a remote connection name from a branch's upstream:** Inspect and rename configuration without inferring continuous synchronization or permissions.
3. **Inspect destinations and explain the limits of local progress:** Verify that recording one clone's correction does not update the others.

### [1.2. Fetch refspecs and stale remote-tracking references](<sections/1. Repository relationships/1.2. Fetch refspecs and stale remote-tracking references.md>)

1. **Read the fetch mapping and verify which references actually move:** Inspect learned tips and FETCH_HEAD while preserving the local branch, index and working edit.
2. **Prune obsolete tracking names within the intended mapping:** Distinguish stale deletion from a branch outside a restricted fetch scope.
3. **Handle a remote default-branch change without silently retargeting work:** Fetch the new alias target while keeping local branch/upstream decisions explicit.

### [1.3. Multiple remotes forks and triangular workflows](<sections/1. Repository relationships/1.3. Multiple remotes forks and triangular workflows.md>)

1. **Name the original project, contributor repository and local clone:** Inspect both remotes and their distinct learned branch states.
2. **Synchronize a clean main through separate learning and publication steps:** Fetch from the team, integrate deliberately and update the contributor copy explicitly.
3. **Publish an isolated proposal without claiming original-project integration:** Set the topic's tracking relationship while verifying the team target stays unchanged.

[← Back to Git and GitHub](<../README.md>)
