# MinusData

Skycraft's copy of [`node-minecraft-data`](https://github.com/PrismarineJS/node-minecraft-data) 3.119.0 (MIT, history
kept) with the Minecraft data (`minecraft-data`) committed as plain files, our own protocol-data fixes, and our own
version line (`<upstream>-minus.N`). It installs under the name `minecraft-data`, so `minecraft-protocol`,
`prismarine-*` and [MinusVersion](https://github.com/SkycraftDevelopment/minusversion) use it without changes.
Plain JavaScript (CommonJS), npm, `standard` style. Architecture: `docs/architecture/overview.md`. Decisions:
`docs/decisions/`. Upstream README: `docs/reference/upstream-readme.md`.

## Team

Developers and non-developers from the Skycraft network use this with an AI coding agent (Claude Code, Gemini, Cursor,
...). Say what you are about to do and why, and do the operational work (git, runs) yourself.

- The owner makes architecture decisions, marks PRs ready for review and merges them. Every PR is opened as a draft.
- No agent remembers earlier sessions. Rebuild context from `git log`, open issues/PRs (`gh`), docs and ADRs.

## Commands

Everything goes through the `Makefile` (`make help` lists all):

```
make install                 install dependencies
make setup                   enable git hooks
make check                   lint + tests (what to run before a PR)
make upstream-fetch          fetch node-minecraft-data and its data repository
make upstream-log            what upstream has that we do not
```

## Rules

Rules live in `.agents/rules/` (`.claude/rules` is a symlink). `safety.md` applies always. The others: `architecture.md`,
`upstream.md`, `git.md`, `testing.md`, `environment.md`. Workflows are skills in `.agents/skills/`: `start-task`,
`ship`, `sync-upstream`, `fix-data`, `release`.

## Invariants

- Branches: `master` mirrors upstream and is never committed to; `minus` is ours
  and changes only through reviewed PRs. The hook blocks direct pushes to `minus` and any push to `upstream`; `master` only ever fast-forwards to `upstream/master`.
- The package name stays `minecraft-data` and the public API stays upstream's. An incompatible change needs an ADR.
- A data fix is proven twice: a test with a real packet dump that fails without it, and the packet parsed completely
  by `minecraft-protocol`.
- Every data fix is also offered upstream (`PrismarineJS/minecraft-data`) by a human; when upstream ships it, take theirs.
- `LICENSE` is upstream's MIT license and stays unchanged.
- Other projects (`minusversion`, `exploitable`...) are read-only from here.
- Language: everything is in English (code, docs, commits, PRs). Chat with the user in the language they write in.
