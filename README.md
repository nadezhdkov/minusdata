<h1 align="center">MinusData</h1>

<p align="center">
  Skycraft's copy of <a href="https://github.com/PrismarineJS/node-minecraft-data">node-minecraft-data</a> with the
  Minecraft data committed in the repository and our own protocol-data fixes.
</p>

<p align="center">
  <a href="#install">Install</a>&nbsp;·&nbsp;
  <a href="#what-is-different-from-node-minecraft-data">Differences</a>&nbsp;·&nbsp;
  <a href="#documentation">Documentation</a>&nbsp;·&nbsp;
  <a href="NOTICE.md">License and notice</a>
</p>

MinusData is **private to Skycraft**. It installs under the name `minecraft-data`, so `minecraft-protocol`,
`prismarine-*` and [MinusVersion](https://github.com/SkycraftDevelopment/minusversion) use it without code changes.
It started as a copy of `node-minecraft-data` 3.119.0 and keeps its API; what changes is that the data (the packet
definitions, blocks, items...) lives in this repository and we fix it as soon as our servers hit a problem.

## Install

Pin a release tag as a direct dependency and override the transitive ones (npm reads `overrides` only from the root
project, so a project that depends on MinusVersion repeats both lines):

```json
"dependencies": { "minecraft-data": "github:nadezhdkov/minusdata#v3.119.0-minus.1" },
"overrides": { "minecraft-data": "$minecraft-data" }
```

The repository is private: the machine (and CI) needs GitHub access to it, and npm 12 needs `allow-git=all`
([`docs/development/local-environment.md`](docs/development/local-environment.md)).

## What is different from node-minecraft-data

- **Data vendored** instead of a git submodule, so a `github:` install is complete ([ADR-0001](docs/decisions/0001-own-copy-with-vendored-data.md)).
- **Fixes** to packet definitions, each with a real packet dump as a test ([`docs/operations/compatibility.md`](docs/operations/compatibility.md)).
- **Version line** `<upstream>-minus.N` ([ADR-0002](docs/decisions/0002-version-line.md)).
- Upstream's publish and release workflows are removed; CI is ours.

## Development

```bash
make install && make setup && make check
```

Everything goes through the `Makefile` (`make help`). Agents and humans follow `AGENTS.md` and `.agents/rules/`.

## Documentation

- [`docs/architecture/overview.md`](docs/architecture/overview.md): how the pieces fit.
- [`docs/decisions/`](docs/decisions/): ADRs.
- [`docs/development/`](docs/development/): workflow, upstream sync, releasing, local environment.
- [`docs/operations/`](docs/operations/): consumers and compatibility.
- [`docs/reference/upstream-readme.md`](docs/reference/upstream-readme.md): upstream's README (API usage).
- [`changelog/`](changelog/): what changed per release.

Licensed under the MIT license of the upstream project ([`LICENSE`](LICENSE), [`NOTICE.md`](NOTICE.md)).
