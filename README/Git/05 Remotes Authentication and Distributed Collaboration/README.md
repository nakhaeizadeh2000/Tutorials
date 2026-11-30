# Remotes Authentication and Distributed Collaboration

Follow references and intended updates across several repositories. Learn transfer,
integration races and access diagnosis before hosted review. Complete
[local recovery](<../04 Undo Recovery and Interrupted Work/README.md>) first.
This domain is complete for the track's initial baseline; its local and offline
checks are distinguished from hosted access in each lesson.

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

## 2. Exchanging work

### [2.1. Push destinations and non-fast-forward rejection](<sections/2. Exchanging work/2.1. Push destinations and non-fast-forward rejection.md>)

1. **Choose the repository, source and destination explicitly:** Publish a selected branch under an intentional remote name and explain configuration-dependent defaults.
2. **Read a rejection as evidence about the attempted update:** Distinguish ancestry rejection from remote refusal and verify preserved state.
3. **Integrate both changes before retrying publication:** Reproduce a two-clone race, inspect a dry run and preserve both writers' changes.

### [2.2. Pull as an explicit integration choice](<sections/2. Exchanging work/2.2. Pull as an explicit integration choice.md>)

1. **Separate learning from the integration policy:** Identify the current destination branch and select fast-forward-only, merge, replay or squash intentionally.
2. **Compare the policies from the same starting history:** Verify learned references, recorded parents and combined contents across independent clones.
3. **Preserve dirty work and choose a policy deliberately:** Diagnose refusal and configuration-dependent behavior without treating autostash as guaranteed conflict-free recovery.

### [2.3. Coordinated rewritten updates and explicit leases](<sections/2. Exchanging work/2.3. Coordinated rewritten updates and explicit leases.md>)

1. **State the expected remote value before replacing published history:** Reject a stale conditional update without changing the collaborator's publication.
2. **Observe why background fetch changes an implicit lease:** Compare a retained explicit expectation with a newly learned tracking tip and preserve the collaborator's intended change.
3. **Use lease safeguards within their actual limits:** Reproduce implicit-lease omission and includes-check refusal while distinguishing equality, incorporation and reviewed intent.

## 3. Access and diagnosis

### [3.1. HTTPS SSH credential helpers and identity](<sections/3. Access and diagnosis/3.1. HTTPS SSH credential helpers and identity.md>)

1. **Distinguish attribution, service identity and repository permission:** Trace commit metadata, verified endpoint, selected account and operation authority independently.
2. **Inspect HTTPS helper selection without exposing actual credentials:** Observe dummy helper context and path selection without contacting a host.
3. **Verify SSH key selection and host trust as separate checks:** Derive a temporary public key and inspect an offline profile without granting server trust.

### [3.2. Transport and remote failures](<sections/3. Access and diagnosis/3.2. Transport and remote failures.md>)

1. **Find the last established boundary for the attempted operation:** Separate transport, identity, permission, ancestry and object evidence.
2. **Distinguish an absent reference from an inaccessible destination:** Verify ls-remote outcomes and a server-side deletion refusal without changing the branch.
3. **Turn ambiguous messages into a scoped diagnostic handoff:** Choose discriminating next observations and retain uncertainty after a lost response.

## 4. Collaboration assessment

### [4.1. Resolve a two-clone integration race](<sections/4. Collaboration assessment/4.1. Resolve a two-clone integration race.md>)

1. **Define the publication target and preservation criteria:** Keep both writers' recorded work and the primary checkout's unfinished draft states.
2. **Integrate, observe the second race and verify the final result:** Reproduce stale counts, handle another publication and test the exact shared result.
3. **Give a handoff that distinguishes publication from local checkout state:** Use reference, ancestry and behavior evidence without claiming every clone synchronized.

## 5. Overlaps to avoid

### [5.1. Boundaries of remote collaboration](<sections/5. Overlaps to avoid/5.1. Boundaries of remote collaboration.md>)

1. **Separate repository exchange from hosted review and delivery:** Route each question to its precise owner and name the evidence needed.
2. **Choose deeper study from the missing mechanism or recovery decision:** Distinguish series editing, protocol internals, scale and repository incidents.
3. **Write a collaboration handoff with explicit evidence limits:** Interpret publication, stale approval, old clone state and an uncertain push outcome.

[← Back to Git and GitHub](<../README.md>)
