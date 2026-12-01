# Repository Security Backups and Migration

Review repository trust, verify the integrity and custody of data,
and rehearse recovery and migration. Complete
[repository scale and maintenance](<../13 Repository Scale Performance and Maintenance/README.md>)
first. This domain is in progress.

## 1. Trust and exposure

### [1.1. Repository trust configuration and executable surfaces](<sections/1. Trust and exposure/1.1. Repository trust configuration and executable surfaces.md>)

1. **Find the authority for repository trust** across ownership and configuration.
2. **Inspect which inputs can cause execution or network access** before invoking Git operations.
3. **Inspect a fixture without invoking its configured commands** and verify ownership and bare-store guards.

[← Back to Git and GitHub](<../README.md>)
