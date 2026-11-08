# Architecture decisions

One short file per decision, numbered, never rewritten: a changed decision gets a new ADR that supersedes the old one.

| # | Title | Status |
|---|---|---|
| [0001](0001-own-copy-with-vendored-data.md) | Own copy of node-minecraft-data with the data vendored | Accepted |
| [0002](0002-version-line.md) | Version line `<upstream>-minus.N` | Accepted |
| [0003](0003-sync-with-upstream-by-merge.md) | Sync with upstream by merge, small data patches | Accepted |
| [0004](0004-keep-the-minecraft-data-package.md) | Keep the `minecraft-data` package name and API | Accepted |

## Template

```markdown
# ADR-XXXX: Title
- Status: Proposed | Accepted | Superseded by ADR-YYYY
- Date: YYYY-MM-DD

## Context
## Decision
## Consequences
## Alternatives considered
```
