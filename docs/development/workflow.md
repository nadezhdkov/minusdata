# Workflow

1. Branch from `minus`: `git switch -c <type>/<issue>-<slug> origin/minus`.
2. Change the smallest set of files; add a fixture test for a data fix (`fix-data` skill).
3. `make check`.
4. Push the branch and open a **draft** PR with `gh pr create --draft --base minus`, filling the template.
5. The owner marks it ready and merges. Never push to `minus`; `master` only fast-forwards to upstream.

Try a branch in MinusVersion before merging: see `.agents/rules/environment.md`.
