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

[← Back to track](<../README.md>)
