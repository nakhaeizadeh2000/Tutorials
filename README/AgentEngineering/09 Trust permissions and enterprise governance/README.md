# Trust permissions and enterprise governance

Build authorization, provenance, privacy and approval controls for a tenant-scoped document review service.

## 1. Security controls

### [1.1. Agent threat modeling](<sections/1. Security controls/1.1. Agent threat modeling.md>)

1. **Draw people, services and data** — Identify trusted identities, untrusted content, storage and an external model supplier.
2. **Choose an assurance check per boundary** — Convert each risk into a fixture with a meaningful expected state.

### [1.2. Tool permissions and sandboxing](<sections/1. Security controls/1.2. Tool permissions and sandboxing.md>)

1. **Constrain runtime authority** — Enforce actor, tenant, permitted operation and destination in the application and independently in deployment.
2. **Prove that denials prevent effects** — Run a local permission fixture for a scoped read and several denied operations.

### [1.3. Untrusted instructions and verification](<sections/1. Security controls/1.3. Untrusted instructions and verification.md>)

1. **Preserve provenance through planning** — Give instructions an application authority and keep retrieved text labeled as content.
2. **Verify only permitted proposals** — Exercise a defensive fixture for allowed scoped references and rejected unknown or malformed proposals.

### [1.4. Plugin and skill supply chain](<sections/1. Security controls/1.4. Plugin and skill supply chain.md>)

1. **Pin provenance and capabilities** — Review provenance, immutable package bytes and new permissions before activation.
2. **Exercise a denied update and rollback** — Check the candidate before admission and restore a known-good fixture version.

## 2. Governance in practice

### [2.1. Tenant isolation retention and residency](<sections/2. Governance in practice/2.1. Tenant isolation retention and residency.md>)

1. **Derive policy from the tenant and data class** — Authorize the lookup and evaluate provider, region and allowed fields together.
2. **Test scoping, minimization and deletion** — Run a local fixture with colliding IDs and a scoped deletion.

### [2.2. Approval and audit trails](<sections/2. Governance in practice/2.2. Approval and audit trails.md>)

1. **Bind identity, scope and exact parameters** — Check proposal identity, document revision, destination and expiry at execution.
2. **Reconstruct what the executor did** — Test a stable proposal, tampered destination and duplicate execution request.

## 3. Overlaps to avoid

### [3.1. Security boundaries](<sections/3. Overlaps to avoid/3.1. Security boundaries.md>)

1. **Connect each control to its owner** — Distinguish identity, model output validation, runtime containment and audit evidence.
2. **Plan checks across several surfaces** — Use the same trust outcomes for a ChatGPT plugin, a repo tool and the document service.

[← Back to track](<../README.md>)
