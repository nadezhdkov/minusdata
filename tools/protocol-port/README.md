# Protocol port tools (26.3, MinusVersion#9)

Scratch tools used to derive the 26.3 protocol from the server jar. Method: `docs/development/extracting-protocol.md` in
MinusVersion. They assume a work directory `$WORK` with:

- `gen261/generated/reports/packets.json`, `gen263/...`: Mojang's `--reports` output for both versions;
- `name-map.json`: vanilla packet name -> minecraft-data name per state/direction, built by aligning the 26.1 report with
  minecraft-data's 26.1 mapper by packet id;
- `inner261.jar`, `inner263.jar`: the inner server jars (for `javap-all.sh`, run inside `eclipse-temurin:25-jdk`).

| File | What it does |
|---|---|
| `gen-protocol.py` | rewrites the packet id tables of `pc/26.3/protocol.json` from the report and adds the new packet types |
| `audit-client.js` | native 26.3 client against a local Paper: lists every packet that fails to parse or leaves bytes unread, and dumps them to `$WORK/dump263/` |
| `walk-packet.js` | walks a dumped packet field by field with the current definition to find where it diverges |
| `javap-all.sh` | `javap -p -c` of every network/core class of a jar, for diffing two versions |

The paths inside the scripts still point at the author's machine in places (`/home/hope/...`); adjust before reuse.
