# Git Automation and GitHub Actions

Write reliable Git checks and reason about which event, revision and permissions
govern a GitHub Actions run. Complete
[repository composition](<../10 Repository Composition Portability and Large Assets/README.md>)
first. This domain is in progress. Lessons distinguish local execution,
documented hosted behavior and actual service runs.

## 1. Reliable local automation

### [1.1. Script Git with stable output and explicit revisions](<sections/1. Reliable local automation/1.1. Script Git with stable output and explicit revisions.md>)

1. **Choose output by the question the script must answer** using documented formats and explicit scope.
2. **Parse a rename and a newline-containing path without splitting them** using a NUL-delimited status stream.
3. **Freeze revision inputs and handle command-specific statuses** by carrying verified IDs and checking operation results.

[← Back to Git and GitHub](<../README.md>)
