# Architecture rules

Full picture: `docs/architecture/overview.md`. Decisions and their reasons: `docs/decisions/`.

1. **Same package, same API.** The package is named `minecraft-data` and exports what upstream exports. Additions are
   allowed; removals and behavior changes need an ADR (ADR-0004).
2. **Data is plain files.** `minecraft-data/` is committed as files, not a submodule (ADR-0001), because npm does not
   fetch submodules for `github:` dependencies.
3. **Small, targeted data patches.** One fix, one commit, touching only the version files that need it, so the next
   upstream sync conflicts as little as possible. Never reformat or regenerate JSON files.
4. **Fix the layer that is wrong.** Packet definitions live here; encoding lives in `minecraft-protocol`; game logic in
   MinusVersion. Prove which layer it is before patching (`fix-data`).
5. **Every fix has a regression test** with a real packet dump in `test/fixtures/`.
6. **Every fix is offered upstream** and recorded in the changelog ("sent upstream: #NNNN").
7. A structural decision gets an ADR in `docs/decisions/`.
