# Skill engineering and repository harnesses

Turn a recurring documentation review into a versioned skill with a deterministic checker. Add repository guidance, discoverability checks and a read-only review workflow.

## 1. Skill design

### [1.1. Skill versus prompt hook tool and agent](<sections/1. Skill design/1.1. Skill versus prompt hook tool and agent.md>)

1. **Choose by ownership and timing** — Distinguish a prompt, skill, tool, hook and agent by what each controls.
2. **Design a reusable documentation review** — Assign judgment and deterministic checks to the mechanisms that can verify them.
3. **Check the design against variants** — Handle requested, repeated and mandatory checks without depending on the same trigger for all three.

### [1.2. SKILL.md metadata and progressive disclosure](<sections/1. Skill design/1.2. SKILL.md metadata and progressive disclosure.md>)

1. **Write precise discovery metadata** — Make the skill's name, task, trigger and scope clear before its full instructions load.
2. **Create a small portable skill package** — Separate the core procedure, a reference and an executable checker.
3. **Test the package at the appropriate boundary** — Run good and bad checker inputs and define what a later host test must observe.

### [1.3. Skill invocation and distribution](<sections/1. Skill design/1.3. Skill invocation and distribution.md>)

1. **Install locally and verify discovery** — Put the sample in a disposable repository and confirm the client lists the intended package.
2. **Test explicit and automatic invocation independently** — Observe skill selection and execution on positive and adjacent prompts.
3. **Package shared use with clear dependencies** — Document permissions and differences across local and hosted surfaces.

## 2. Repository operations

### [2.1. AGENTS.md as a repository map](<sections/2. Repository operations/2.1. AGENTS.md as a repository map.md>)

1. **Make the root entry point useful** — Write a small repository map with architecture, verification and evidence ownership.
2. **Put local guidance near the work** — Scope a documentation rule to the directory where it applies.
3. **Verify what a new session can discover** — Check command paths and compare the instruction sources for two starting directories.

### [2.2. Headless Codex hooks and CI checks](<sections/2. Repository operations/2.2. Headless Codex hooks and CI checks.md>)

1. **Run a read-only review with an explicit artifact** — Use non-interactive Codex and distinguish its process result from the report.
2. **Check the report in ordinary code** — Run a local verifier on valid, malformed and empty results.
3. **Use hooks and CI at their actual boundaries** — Place lifecycle feedback and merge requirements where they can be independently verified.

### [2.3. Skill evaluation and upgrades](<sections/2. Repository operations/2.3. Skill evaluation and upgrades.md>)

1. **Define trigger and outcome checks** — Choose positive, adjacent and dependency-failure cases for the same skill.
2. **Score recorded runs independently** — Report selection errors separately from missing process and artifact evidence.
3. **Protect the interface across upgrades** — Compare revisions on preserved cases before changing the description, script or result format.

## 3. Overlaps to avoid

### [3.1. Skill and repository boundaries](<sections/3. Overlaps to avoid/3.1. Skill and repository boundaries.md>)

1. **Identify portable and host-specific inputs** — Place skill procedures, invocation settings and workspace permissions with their owners.
2. **Diagnose a packaging or policy failure** — Use a concrete review to locate discovery, runtime dependencies and enforcement.
3. **Plan a transfer between surfaces** — Choose which artifact to keep and which assumptions to test again.

[← Back to track](<../README.md>)
