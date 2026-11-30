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

[← Back to track](<../README.md>)
