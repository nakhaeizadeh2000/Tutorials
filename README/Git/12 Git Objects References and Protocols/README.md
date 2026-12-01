# Git Objects References and Protocols

Inspect Git's object graph and learn how storage, references and object
exchange support the workflows you already use. Complete
[repository automation](<../11 Git Automation and GitHub Actions/README.md>)
first. This domain is in progress.

## 1. Object storage

### [1.1. Blobs trees commits and annotated-tag objects](<sections/1. Object storage/1.1. Blobs trees commits and annotated-tag objects.md>)

1. **Identify what each object records** and which inputs determine its ID.
2. **Construct and verify each object in isolation** with deterministic plumbing examples.
3. **Explain what the object graph proves** using observed snapshots, commit ancestry and tag targets.

### [1.2. Loose objects packs deltas and reachability](<sections/1. Object storage/1.2. Loose objects packs deltas and reachability.md>)

1. **Locate logical objects in loose and packed representations** and explain their stable IDs.
2. **Inspect a real pack and compare both reconstructed blobs** across full and delta entries.
3. **Choose roots when explaining reachability** and distinguish presence from graph retention.

[← Back to Git and GitHub](<../README.md>)
