# ADR-0001: Own copy of node-minecraft-data with the data vendored
- Status: Accepted
- Date: 2026-11-08

## Context
MinusVersion and every Skycraft bot parse packets with definitions from `minecraft-data`. Two bugs found in 3.119.0
(`declare_recipes` on 1.21.1 and 1.21.3, MinusVersion issue #8) sat in the data, and a fix waits for an upstream
release. `node-minecraft-data` keeps the data in a git submodule, and npm does not fetch submodules for `github:`
dependencies: an install from a fork arrives with no data (measured: 136 KB instead of 499 MB).

## Decision
- MinusData is a fork of `PrismarineJS/node-minecraft-data` at `github.com/nadezhdkov/minusdata`, private like the other
  Skycraft repositories.
- The data from `PrismarineJS/minecraft-data` is committed as plain files in `minecraft-data/` (the submodule is
  removed), so a `github:` dependency installs complete.
- Upstream workflows that publish or trigger releases are removed; CI is ours.
- `master` mirrors upstream; `minus` is the default branch with our changes (ADR-0003).

## Consequences
- We can fix data and add Minecraft versions without waiting for upstream, and still merge what upstream ships.
- The repository is large (about 500 MB, 394 MB of it Bedrock data kept to avoid conflicts in `dataPaths.json`).
- Consumers need credentials to the private repository, and (npm 12) `allow-git`.
- The repository lives in a personal account; it can be transferred to the Skycraft organization later.

## Alternatives considered
- **Runtime patches in MinusVersion**: fine for tiny fixes, no help for new versions.
- **A registry package built by CI** (GitHub Packages): cleaner installs, but needs release infrastructure and tokens.
- **Staying on upstream npm releases**: no control over timing.
