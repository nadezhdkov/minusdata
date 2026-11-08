# Upstream rules

Upstream is `https://github.com/PrismarineJS/node-minecraft-data` (remote `upstream`); its data repository is
`https://github.com/PrismarineJS/minecraft-data`. Process: `docs/development/upstream-sync.md`.

- Bring upstream in by **merge** (`sync-upstream`), on a branch, never on `minus` or `master`. No rebases of upstream
  history, no squashing upstream commits.
- `master` mirrors `upstream/master` exactly (fast-forward only). Our work lives on `minus`.
- Record the upstream commits we are based on in `package.json` (`upstream.commit` for node-minecraft-data,
  `upstream.dataCommit` for the data) and in the next changelog.
- Our own commits never touch the upstream remote. A fix useful to everyone is offered upstream as a separate PR from a
  personal fork, by a human; mark it in the changelog.
- When upstream ships the same fix we made, take theirs on the next sync and drop ours (and its fixture if redundant).
