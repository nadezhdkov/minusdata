# ADR-0004: Keep the `minecraft-data` package name and API
- Status: Accepted
- Date: 2026-11-08

## Context
`minecraft-protocol`, `prismarine-registry`, `prismarine-block`, `prismarine-physics` and MinusVersion all
`require('minecraft-data')`.

## Decision
- The package keeps the name `minecraft-data` and upstream's API. Consumers replace it with an npm override:
  `"minecraft-data": "github:nadezhdkov/minusdata#vX.Y.Z-minus.N"` as a direct dependency plus
  `"overrides": { "minecraft-data": "$minecraft-data" }`. npm applies overrides of the root project only, so every
  consumer repeats them (MinusVersion, Exploitable).
- Additions are fine; removals or behavior changes need an ADR.

## Consequences
- No code changes in consumers or third-party libraries.
- A consumer that forgets the override silently uses upstream's data.

## Alternatives considered
- **A new package name** (`minusdata`): every dependent would need patching.
