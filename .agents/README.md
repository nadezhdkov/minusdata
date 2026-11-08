# Agent Guidelines and Workflows

Rules and workflow skills for AI coding agents working on MinusData. `.claude/rules` and `.claude/skills` are symlinks
to this directory, so every agent (Claude Code, Gemini, Cursor, ...) reads the same files.

## Structure

- **`rules/`**: invariants, boundaries and project standards.
  - [`safety.md`](rules/safety.md): operation classification (SAFE, REVIEW, FORBIDDEN).
  - [`architecture.md`](rules/architecture.md): API compatibility, vendored data, small patches.
  - [`upstream.md`](rules/upstream.md): how code moves between us and PrismarineJS.
  - [`git.md`](rules/git.md): branches, commits, PRs, hooks.
  - [`testing.md`](rules/testing.md): verification layers.
  - [`environment.md`](rules/environment.md): consumers and how to try a change in them.
- **`skills/`**: multi-step workflows.
  - [`start-task`](skills/start-task/SKILL.md): start a task on a clean branch.
  - [`ship`](skills/ship/SKILL.md): verify, commit, push, open a draft PR.
  - [`sync-upstream`](skills/sync-upstream/SKILL.md): merge new upstream commits and data.
  - [`fix-data`](skills/fix-data/SKILL.md): prove a data bug with a dump, then fix it.
  - [`release`](skills/release/SKILL.md): cut a version tag.

Top-level overview and invariants: [`AGENTS.md`](../AGENTS.md).
