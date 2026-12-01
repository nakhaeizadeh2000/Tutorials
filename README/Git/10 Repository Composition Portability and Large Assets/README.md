# Repository Composition Portability and Large Assets

Manage path representations, repository composition and externally stored large
contents without losing reproducibility. Complete
[release maintenance](<../09 Team History Policies and Release Maintenance/README.md>)
first. This domain is in progress; only existing lessons are linked. Each lesson
states its actual environment and verification limits.

## 1. Portable contents

### [1.1. Attributes line endings encodings and normalization](<sections/1. Portable contents/1.1. Attributes line endings encodings and normalization.md>)

1. **Specify stored and checked-out representations separately:** Select path-specific text/eol policy and diagnose effective attribute precedence.
2. **Observe index bytes, working bytes and effective policy:** Compare LF, CRLF, preserved binary and declared UTF-16 checkout behavior.
3. **Normalize existing contents as an inspectable change:** Prepare a scoped conversion without rewriting history or selecting an untracked draft.
4. **Choose encoding conversion only with tested client support:** Preserve actual byte/encoding contracts and assess each tool path rather than assuming universal support.

[← Back to Git and GitHub](<../README.md>)
