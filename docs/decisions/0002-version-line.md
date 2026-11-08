# ADR-0002: Version line `<upstream>-minus.N`
- Status: Accepted
- Date: 2026-11-08

## Context
Consumers need to know which upstream data a release contains, and a way to tell our releases apart.

## Decision
- Versions are `<upstream version>-minus.<N>`, for example `3.119.0-minus.1`. `N` increases for our changes on the same
  upstream base and resets to 1 when the upstream version changes.
- Git tags are `v<version>`; consumers pin a tag (`github:nadezhdkov/minusdata#v3.119.0-minus.1`), never a branch.
- A semver range written by third parties (`^3.114.0`) is satisfied by `3.119.0-minus.1` only through `overrides`, which
  replaces the dependency regardless of range.

## Consequences
- The upstream base is visible in every tag.
- Pre-release ordering of `-minus.N` is irrelevant because nothing resolves ranges against this package.

## Alternatives considered
- **Our own `0.x` line** (MinusVersion's choice): hides the upstream data version.
