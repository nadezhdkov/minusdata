# Git rules

- `master` mirrors upstream: never commit to it, only fast-forward it to `upstream/master`. `minus` is our default branch and only changes through reviewed pull
  requests.
- Branches: `<type>/<issue>-<slug>`, for example `fix/3-recipe-types`, `chore/upstream-sync-2026-12`.
  Types: `feat`, `fix`, `docs`, `refactor`, `chore`.
- Commits: imperative English subject under 72 characters, a short body explaining *why*.
- Every PR is opened as a **draft** by whoever wrote it. The owner marks it ready and merges.
- PR body follows `.github/pull_request_template.md`. List REVIEW items from `safety.md` under "Needs review".
- Git hooks in `.githooks/` are enabled by `make setup`. Never bypass them (`--no-verify`).
- Never commit: `node_modules/`, lock files, generated files listed in `.gitignore`, files above 50 MB.
- Releases are annotated tags `v<upstream>-minus.N` on `minus` (`release` skill).
- Remote: `https://github.com/nadezhdkov/minusdata` (private).
