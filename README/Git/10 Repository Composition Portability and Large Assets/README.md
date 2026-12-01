# Repository Composition Portability and Large Assets

Manage path representations, repository composition and externally stored large
contents without losing reproducibility. Complete
[release maintenance](<../09 Team History Policies and Release Maintenance/README.md>)
first. This domain is complete. Each lesson states its actual environment and
verification limits.

## 1. Portable contents

### [1.1. Attributes line endings encodings and normalization](<sections/1. Portable contents/1.1. Attributes line endings encodings and normalization.md>)

1. **Specify stored and checked-out representations separately:** Select path-specific text/eol policy and diagnose effective attribute precedence.
2. **Observe index bytes, working bytes and effective policy:** Compare LF, CRLF, preserved binary and declared UTF-16 checkout behavior.
3. **Normalize existing contents as an inspectable change:** Prepare a scoped conversion without rewriting history or selecting an untracked draft.
4. **Choose encoding conversion only with tested client support:** Preserve actual byte/encoding contracts and assess each tool path rather than assuming universal support.

### [1.2. Case sensitivity permissions symlinks and filenames](<sections/1. Portable contents/1.2. Case sensitivity permissions symlinks and filenames.md>)

1. **Detect incompatible names before prescribing a setting:** Separate recorded spelling and filesystem behavior without treating ignoreCase as a physical conversion.
2. **Repair a recorded case collision and its consumer:** Preserve both documents, select unambiguous names and check a fresh Linux clone.
3. **Separate executable/link records from their local representation:** Observe clean nonexecutable state and a plain-file symlink checkout under explicit configuration.
4. **Set a filename policy for the supported toolchain:** Assess reserved names, Unicode/path constraints and actual target verification limits.

### [1.3. Diff merge and clean-smudge filters](<sections/1. Portable contents/1.3. Diff merge and clean-smudge filters.md>)

1. **Locate the operation and its driver** by identifying what each attribute selects and where commands are configured.
2. **Demonstrate an unstable round trip and repair it** by comparing stored, materialized and restaged bytes.
3. **Inspect a projection and a clean merge for omitted evidence** by testing an omitted detail and a singleton field.

## 2. Repository composition

### [2.1. Submodules gitlinks and pinned dependencies](<sections/2. Repository composition/2.1. Submodules gitlinks and pinned dependencies.md>)

1. **Read the pin, repository location and checkout separately** using the parent tree, index, configuration and component queries.
2. **Initialize the exact selected revisions through the dependency chain** and verify detached component checkouts.
3. **Reproduce an unavailable pin and prove a fresh checkout can obtain it** by publishing the component to the prescribed destination first.

### [2.2. Change synchronize and remove submodules](<sections/2. Repository composition/2.2. Change synchronize and remove submodules.md>)

1. **Synchronize a URL and record a deliberate branch-following update** while preserving local edits and distinguishing deinitialization from removal.
2. **Resolve a parent conflict by integrating the component histories** and verify that a fresh reader obtains the resolved pin.

### [2.3. Compare submodules subtrees vendoring and one repository](<sections/2. Repository composition/2.3. Compare submodules subtrees vendoring and one repository.md>)

1. **Choose where files and history should live** from access, history and maintenance needs.
2. **Compare three imports of the same component** to verify identical files with different ancestry.
3. **Plan the next update and preserve provenance** with explicit upstream and attribution records.

## 3. Binary and large-file workflows

### [3.1. Git LFS pointers content and retrieval](<sections/3. Binary and large-file workflows/3.1. Git LFS pointers content and retrieval.md>)

1. **Identify the pointer, content and path rule** by checking what Git stores and what LFS stores.
2. **Verify a missing object and materialize the exact bytes** from a separate local transfer.
3. **Diagnose the boundary that failed** by inspecting staging, checkout, endpoint and consumer evidence.

### [3.2. LFS migration locking and storage trade-offs](<sections/3. Binary and large-file workflows/3.2. LFS migration locking and storage trade-offs.md>)

1. **Choose a forward transition or a history rewrite** from the identity and retention requirements.
2. **Rehearse both choices and retrieve historical objects** with an object map and fresh reader.
3. **Coordinate binary edits and plan asset retention** through locking scope and separate Git/LFS custody.

## 4. Composition assessment

### [4.1. Repair a cross-platform repository onboarding failure](<sections/4. Composition assessment/4.1. Repair a cross-platform repository onboarding failure.md>)

1. **Define what a clean reader must be able to do** for text, component and asset inputs.
2. **Reproduce and repair one failure at a time** and run the report in a fresh reader.
3. **Review the diagnosis and handoff** with evidence for each input and supported environment.

## 5. Overlaps to avoid

### [5.1. Boundaries of repository composition](<sections/5. Overlaps to avoid/5.1. Boundaries of repository composition.md>)

1. **Find the owner from the representation and operation** using recorded and working evidence.
2. **Separate composition from fetching less and changing architecture** by identifying which system owns the decision.
3. **Route a mixed onboarding report** and update the diagnosis as input evidence becomes available.

[← Back to Git and GitHub](<../README.md>)
