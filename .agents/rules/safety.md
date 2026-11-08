# Safety boundaries

MinusData feeds every Skycraft bot (MinusVersion, Exploitable): a bad data change breaks packet parsing for a whole
Minecraft version. Stability beats speed.

## SAFE: do it yourself

- Read anything; run `make` targets; `git status/diff/log/fetch`, `git fetch upstream`.
- Create a branch, edit files for the current task, commit on that branch, open a draft PR (`.agents/rules/git.md`).
- Parse packet dumps and run raw clients against `localhost` servers the owner runs.
- Update docs, ADRs and the changelog.

## REVIEW: allowed, but say so in the PR under "Needs review" and in the chat

- Any change to data files under `minecraft-data/data/` (say which versions it affects and how it was proven).
- Merging upstream (`sync-upstream`): list the upstream commits and data bump in the PR.
- New or bumped dependencies.
- Changes to `.github/`, `.githooks/`, `.agents/`, `.claude/`, `Makefile`, `package.json` scripts.
- Changes to the package name, `main`, or the public API.
- Cutting a release tag.

## FORBIDDEN unless the user explicitly asks for that exact action

- Force push, pushing to `minus`, pushing anything to `master` except a fast-forward to `upstream/master`, `--no-verify`, changing `core.hooksPath`, merging PRs, `gh pr ready`.
- Publishing to npm (the package is private to Skycraft), or pushing anything to the upstream remote.
- Making the repository public.
- Changing `LICENSE`, or removing upstream copyright notices.
- Modifying other projects' files (`minusversion`, `exploitable`...). Read them; change them from their own repo.
- Committing secrets, account credentials, tokens or real server addresses.
- Reformatting, renaming or "improving" upstream files outside the task. Note it in the PR or open an issue.
