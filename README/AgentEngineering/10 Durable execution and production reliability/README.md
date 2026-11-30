# Durable execution and production reliability

Turn the document reviewer into a recoverable, observable service with persisted run decisions and controlled deployment.

## 1. State and recovery

### [1.1. Durable run state and checkpoint resume](<sections/1. State and recovery/1.1. Durable run state and checkpoint resume.md>)

1. **Persist the evidence needed to resume** — Store tenant, run, policy version, status and artifact in an atomic checkpoint.
2. **Restart a process after a committed checkpoint** — Run a local on-disk fixture and check the owner, artifact and revision recovered by a different process.

[← Back to track](<../README.md>)
