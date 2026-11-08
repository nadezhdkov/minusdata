---
name: release
description: Cut a MinusData release (version bump, changelog, annotated tag) after the owner approves it.
---

1. Only with the owner's go-ahead. `minus` must be green in CI and up to date locally.
2. Version = upstream version + `-minus.N` (ADR-0002): `N` goes up for our changes on the same upstream base and resets
   to 1 when upstream's version changes.
3. On a branch `chore/release-<version>`: set `package.json` `version`, finish `changelog/<version>.md`. `ship` it.
4. After the owner merges: `git switch minus && git pull`, `git tag -a v<version> -m "MinusData <version>"`,
   `git push origin v<version>`.
5. Tell the consumers: MinusVersion bumps `github:nadezhdkov/minusdata#v<version>` from its own repository.
