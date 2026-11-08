---
name: ship
description: Verify, commit, push and open a draft PR for the current MinusData task.
---

1. `make check`. For data fixes also show the dump failing before and parsing completely after (`testing.md`).
2. Update docs (`docs/`), the ADR if a decision changed, `docs/operations/compatibility.md` if results changed, and
   `changelog/` (the unreleased version file) for user-visible changes.
3. `git diff` review: no secrets, no reformatting of upstream files, only the data files the fix needs.
4. Commit with a clear subject and a body that explains why.
5. `git push -u origin <branch>`, then `gh pr create --draft --base minus` using the template.
6. Never mark the PR ready and never merge: that is the owner's job.
