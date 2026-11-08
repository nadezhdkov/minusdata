---
name: sync-upstream
description: Merge new node-minecraft-data commits and minecraft-data data into MinusData on a branch, verify and open a draft PR.
---

Full procedure and the data re-vendoring step: `docs/development/upstream-sync.md`.

1. `make upstream-fetch`, then `make upstream-log`. Nothing listed: stop, nothing to do.
2. Fast-forward `master` to `upstream/master`, then branch `chore/upstream-sync-<YYYY-MM>` from `minus` and merge `master`.
3. Conflicts: keep our fix when upstream did not fix the same thing; take upstream's when it did, and drop our
   now-duplicate commit, fixture and changelog line. Never resolve a conflict by reformatting.
4. Re-vendor the data at the commit upstream's submodule now points to (see the doc), re-apply our data fixes that
   upstream still lacks, then `make check`.
5. Try the branch in MinusVersion (`environment.md`): its `make check` and a smoke run.
6. Set `package.json` `upstream.commit` / `upstream.dataCommit`, add the upstream commits under "Upstream" in the
   unreleased changelog, `ship`, listing the sync under "Needs review".
