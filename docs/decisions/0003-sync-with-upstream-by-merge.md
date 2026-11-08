# ADR-0003: Sync with upstream by merge, small data patches
- Status: Accepted
- Date: 2026-11-08

## Context
The repository keeps upstream history so that new Minecraft versions and fixes can be taken as they appear.

## Decision
- `master` fast-forwards to `upstream/master`; `minus` merges `master` on a sync branch (`sync-upstream` skill, no
  rebases, no squash).
- Because the data is vendored, a sync also re-vendors it: upstream's submodule pointer says which commit of
  `PrismarineJS/minecraft-data` to copy in (`docs/development/upstream-sync.md`).
- Our data fixes are small, one commit each, touching only the files they need; when upstream ships the same fix we
  take theirs.

## Consequences
- The re-vendoring step is manual and produces a large diff; it is reviewed by listing the upstream data commits.
- Files we deleted (workflows) and the submodule pointer conflict on every sync as modify/delete: keep them deleted.

## Alternatives considered
- **Rebase our commits**: rewrites history we publish; rejected as in MinusVersion.
