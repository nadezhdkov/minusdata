# Testing and verification

Layers, cheapest first. Run the ones that match your change before opening a PR.

1. **`make check`**: lint (`standard`) and the tests (`mocha`): data loading, and the real packet dumps in
   `test/fixtures/` parsed by `minecraft-protocol`. Always.
2. **Parse the dump yourself** for a new fix: capture the packet with a raw client (`fix-data`), show it fails before
   the change and is read completely (`size === bytes`) after it.
3. **Try it in a consumer**: install this branch in MinusVersion through `overrides` and run its `make check`; for data
   that affects the wire, also `make smoke` there (`.agents/rules/environment.md`).

Rules:
- A data fix needs a fixture test that fails without it.
- Report results honestly: if a layer was skipped or failed, say so in the PR.
