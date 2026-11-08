# Upstream sync

Upstream: `https://github.com/PrismarineJS/node-minecraft-data` (remote `upstream`); data in
`https://github.com/PrismarineJS/minecraft-data`. Decision: [ADR-0003](../decisions/0003-sync-with-upstream-by-merge.md).

## When

- When a bug we hit is already fixed upstream.
- When upstream adds a Minecraft version we need.
- Otherwise about once a month: `make upstream-fetch && make upstream-log`.

## Monthly check

The *Upstream check* workflow (`.github/workflows/upstream-check.yml`, the 1st of each month 09:00 UTC, or run it by hand
from the Actions tab) runs `tools/upstream-check.js`. If `upstream/master` has commits we lack, it opens **one** issue
labelled `upstream-sync` listing them (and edits it on the next run), together with the commit of
`PrismarineJS/minecraft-data` that upstream's submodule now points to and the one our vendored data is based on
(`package.json` `upstream.dataCommit`). When we are up to date it closes that issue. It only reads history and edits
that issue: it never merges, pushes or touches branches. A sync is still done by hand with the steps below.

Locally, `make upstream-check` prints the issue it would write, without calling GitHub.

## How

```bash
make upstream-fetch
make upstream-log                                   # what is new
git switch master && git merge --ff-only upstream/master && git push origin master   # the mirror (owner approves)
git switch -c chore/upstream-sync-2026-12 origin/minus
git merge --no-ff master                            # conflicts: the submodule pointer and deleted workflows
```

Resolve the conflicts: keep the workflows deleted and the submodule removed. Then re-vendor the data at the commit
upstream now points to:

```bash
SHA=$(git ls-tree master minecraft-data | awk '{print $3}')
git clone --filter=blob:none https://github.com/PrismarineJS/minecraft-data.git /tmp/md && git -C /tmp/md checkout $SHA
rsync -a --delete --exclude .git /tmp/md/ minecraft-data/
git status --short minecraft-data | head      # our data fixes show up as reverted here: re-apply those upstream lacks
```

Re-apply each of our data fixes that upstream still lacks (`git log --oneline -- minecraft-data/data` shows them, and
`git show <commit> | git apply`), run `make check`, set `package.json` `upstream.commit` and `upstream.dataCommit`
(the SHA above), and open a draft PR listing the upstream commits.

> This procedure has not been run yet: the first real sync should correct it here.
