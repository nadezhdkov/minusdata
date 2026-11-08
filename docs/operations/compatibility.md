# Compatibility

Fixes MinusData carries over upstream `minecraft-data` 3.119.0. Each is to be sent upstream; drop it when upstream
ships the same change.

| Fix | Versions | Proven with | Sent upstream |
|---|---|---|---|
| `crafting_special_banneraddpattern` removed from the recipe type table (it shifted later types by one) | 1.20.5, 1.21, 1.21.1 | ViaBackwards `declare_recipes` dump, 23324 of 23324 bytes (`test/fixtures`) | not yet |
| `custom_model_data` component is a `varint` (the container shape is 1.21.4's) | 1.21.3 | ViaBackwards `declare_recipes` dump, 20240 of 20240 bytes (`test/fixtures`) | not yet |

## Versions added ahead of upstream

| Version | What | Source | Released upstream |
|---|---|---|---|
| pc 26.3 (protocol 777) | new `protocol.json` and `version.json`; blocks, items, entities... are 26.1's (`dataPaths.json`) | `PrismarineJS/minecraft-data` branch `pc_26_3`, commit `e4cbec4`, applied unchanged | no (3.119.0 stops at 26.1) |

Not included: pc 26.2 (protocol 776). Upstream has a full data set on its `pc_26_2` branch, but its own support
branches (`minecraft-protocol` and Mineflayer `pc26_3`) list `26.1, 26.3` and skip 26.2. Add it from that branch if a
server needs it.

Not verified: 1.20.5 and 1.21 (same table as 1.21.1, no dump), and vanilla servers (only ViaBackwards' output).
Origin: MinusVersion issue #8.
