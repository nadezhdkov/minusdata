# Architecture

```
PrismarineJS/minecraft-data ──(data files, re-vendored on sync)──┐
PrismarineJS/node-minecraft-data ──(merge)──> master ──(merge)──> minus = MinusData
                                                                     │  installs as `minecraft-data`
        minecraft-protocol, prismarine-*  ◄───────────────────────────┤  (npm overrides)
        MinusVersion ◄── Exploitable                                  ▼
```

- `index.js`, `lib/`, `typings/`, `bin/generate_data.js`: upstream's loader and typings generator.
- `minecraft-data/data/`: the data, per platform and version (`pc/<version>/protocol.json`, blocks, items, ...).
  `dataPaths.json` maps a Minecraft version to the folder holding each file (several versions share a folder).
- `data.js`, `index.d.ts`: generated on install by `prepare` (`generate:data`, `generate:types`); not committed.
- `test/`: upstream's loading tests plus our fixture tests (real packets parsed by `minecraft-protocol`).

What is ours: the vendored data layout (ADR-0001), data fixes, tests with real dumps, this documentation.
