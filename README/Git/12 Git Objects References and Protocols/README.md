# Git Objects References and Protocols

Inspect Git's object graph and learn how storage, references and object
exchange support the workflows you already use. Complete
[repository automation](<../11 Git Automation and GitHub Actions/README.md>)
first.

## 1. Object storage

### [1.1. Blobs trees commits and annotated-tag objects](<sections/1. Object storage/1.1. Blobs trees commits and annotated-tag objects.md>)

1. **Identify what each object records** and which inputs determine its ID.
2. **Construct and verify each object in isolation** with deterministic plumbing examples.
3. **Explain what the object graph proves** using observed snapshots, commit ancestry and tag targets.

### [1.2. Loose objects packs deltas and reachability](<sections/1. Object storage/1.2. Loose objects packs deltas and reachability.md>)

1. **Locate logical objects in loose and packed representations** and explain their stable IDs.
2. **Inspect a real pack and compare both reconstructed blobs** across full and delta entries.
3. **Choose roots when explaining reachability** and distinguish presence from graph retention.

### [1.3. Object formats and interoperability](<sections/1. Object storage/1.3. Object formats and interoperability.md>)

1. **Discover the object format instead of assuming it** using Git's format and revision queries.
2. **Test same-format exchange and mixed-format rejection** with explicit local stores and exact bytes.
3. **Inspect a hosted repository with read-only evidence** through GitHub metadata and the Git protocol.

## 2. References and checkout state

### [2.1. Reference namespaces symbolic refs and transactions](<sections/2. References and checkout state/2.1. Reference namespaces symbolic refs and transactions.md>)

1. **Distinguish a reference name, its target and its object** using the current ref and revision interfaces.
2. **Reject a stale write and retry from verified state** in a multi-ref transaction.
3. **Match the update API to the state you need to protect** using expected values and supported commands.

### [2.2. Ref storage files packed refs and reftable](<sections/2. References and checkout state/2.2. Ref storage files packed refs and reftable.md>)

1. **Compare reference backends and keep the object graph separate** across files, packed refs and reftable.
2. **Verify a migration in a disposable repository** and compare exact reference and reflog views.
3. **Plan around writers and tool compatibility** before changing a shared repository.

### [2.3. Index stages stat data and linked-worktree layout](<sections/2. References and checkout state/2.3. Index stages stat data and linked-worktree layout.md>)

1. **Find the private index and shared object directory** through Git's path queries.
2. **Refresh stat data and inspect all three conflict inputs** before recording a resolution.
3. **Explain what moved and what stayed private** across two worktrees in one repository.

## 3. Exchanging objects

### [3.1. Fetch and push negotiation over Git protocols](<sections/3. Exchanging objects/3.1. Fetch and push negotiation over Git protocols.md>)

1. **Identify which process reads or receives objects** for fetch and push.
2. **Trace one push and a fetch that share a baseline** and verify their reference effects.
3. **Diagnose the boundary the trace can establish** across transport, objects and checkout.

### [3.2. Shallow boundaries and promisor objects](<sections/3. Exchanging objects/3.2. Shallow boundaries and promisor objects.md>)

1. **Identify the missing ancestry or missing content** in two kinds of reduced clone.
2. **Compare shallow and partial readers of one server** and verify their exact differences.
3. **Verify the server and choose the repair** using capability, history and local object evidence.

## 4. Mechanism assessment

### [4.1. Construct and explain a commit without porcelain](<sections/4. Mechanism assessment/4.1. Construct and explain a commit without porcelain.md>)

1. **Predict the objects before writing them** within a two-directory snapshot.
2. **Build two trees through an alternate index** and name the resulting commit.
3. **Explain the graph using observations** of reuse, history and checkout state.

## 5. Overlaps to avoid

### [5.1. Boundaries of Git internals](<sections/5. Overlaps to avoid/5.1. Boundaries of Git internals.md>)

1. **Find the mechanism behind the observed state** across objects, refs, index and exchange.
2. **Move from mechanism to the right operational lesson** with evidence from a constructed handoff.

[← Back to Git and GitHub](<../README.md>)
