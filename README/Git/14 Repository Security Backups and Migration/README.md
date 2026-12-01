# Repository Security Backups and Migration

Review repository trust, verify the integrity and custody of data,
and rehearse recovery and migration. Complete
[repository scale and maintenance](<../13 Repository Scale Performance and Maintenance/README.md>)
first.

## 1. Trust and exposure

### [1.1. Repository trust configuration and executable surfaces](<sections/1. Trust and exposure/1.1. Repository trust configuration and executable surfaces.md>)

1. **Find the authority for repository trust** across ownership and configuration.
2. **Inspect which inputs can cause execution or network access** before invoking Git operations.
3. **Inspect a fixture without invoking its configured commands** and verify ownership and bare-store guards.

### [1.2. Credential exposure and history-removal decisions](<sections/1. Trust and exposure/1.2. Credential exposure and history-removal decisions.md>)

1. **Contain access before rewriting history** and verify issuer-side effects.
2. **Verify three outcomes with a dummy marker** across the issuer model, current snapshot and earlier copies.
3. **Inventory the copies and decide what to clean** with owners and evidence.

## 2. Integrity and recovery copies

### [2.1. Verify object integrity and diagnose missing data](<sections/2. Integrity and recovery copies/2.1. Verify object integrity and diagnose missing data.md>)

1. **Classify the evidence before changing the store** by distinguishing refs, promised objects and loss.
2. **Preserve a damaged fixture and repair an independent copy** with exact object identity checks.
3. **Decide which copy can supply a safe recovery** before moving or publishing refs.

### [2.2. Bundles mirrors backups and restore drills](<sections/2. Integrity and recovery copies/2.2. Bundles mirrors backups and restore drills.md>)

1. **Specify what each recovery copy can reproduce** across Git and external state.
2. **Restore full and incremental Git data in fresh copies** with exact ref and content checks.
3. **Verify the data outside the main object database** through explicit backup and consumer tests.

## 3. History and repository migration

### [3.1. Plan and verify a filter-repo rewrite](<sections/3. History and repository migration/3.1. Plan and verify a filter-repo rewrite.md>)

1. **Record the scope and analyze before rewriting** with a preserved original.
2. **Rewrite only the disposable candidate** and compare removed and retained content.
3. **Review the result before planning publication** using ref, commit and consumer evidence.

### [3.2. Split combine and move repositories](<sections/3. History and repository migration/3.2. Split combine and move repositories.md>)

1. **Choose the history and destination relationship** for extraction, integration or transfer.
2. **Extract a component and integrate it into a new consumer** with verified refs and contents.
3. **Plan the hosted move with separate evidence** for platform records and external data.

### [3.3. Coordinate cutover without reintroducing old history](<sections/3. History and repository migration/3.3. Coordinate cutover without reintroducing old history.md>)

1. **Define the freeze, go criteria and rollback boundary** before moving consumers.
2. **Require a fresh reader to confirm both stores** through exact refs and LFS bytes.
3. **Reconcile collaborators against the new baseline** before resuming writes.

## 4. Operations assessment

### [4.1. Rehearse a leaked dummy credential and repository cutover](<sections/4. Operations assessment/4.1. Rehearse a leaked dummy credential and repository cutover.md>)

1. **Define the acceptance evidence before changing anything** across access, recovery and migration.
2. **Run a local incident and cutover drill** and verify its original and rewritten copies.
3. **Write the incident and migration handoff** with explicit limits on removal claims.

## 5. Overlaps to avoid

### [5.1. Boundaries of repository operations](<sections/5. Overlaps to avoid/5.1. Boundaries of repository operations.md>)

1. **Route the incident to the component that owns it** across Git, distribution and incident response.
2. **Carry forward only claims the evidence supports** when reporting a restore or containment.

[← Back to Git and GitHub](<../README.md>)
