---
name: start-task
description: Start a new MinusData task on a clean branch with context rebuilt from git, issues and docs.
---

1. `git status` must be clean. `git fetch`, then branch from `minus`: `git switch -c <type>/<issue>-<slug> origin/minus`.
2. Read `AGENTS.md`, the rules in `.agents/rules/`, and the doc that matches the area (`docs/architecture/`).
3. `gh issue view <n>` for the task. If it is not clear, ask before coding.
4. State the plan in two or three lines, including which REVIEW items from `safety.md` you expect to touch.
5. Run `make check` once to confirm the baseline is green.
