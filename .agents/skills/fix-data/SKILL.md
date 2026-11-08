---
name: fix-data
description: Prove a protocol-data bug (PartialReadError, wrong packet or item component definition) with a real dump, then fix it in the data and add a fixture test.
---

1. Reproduce with a raw `minecraft-protocol` client on the version that fails. Hook the play deserializer's
   `parsePacketBuffer` to save the failing packet bytes (the first byte(s) are the packet id).
2. Walk the packet with a `ProtoDef` over that version's protocol, one array element at a time, until it fails. The
   failing field tells you the layer: a type id that does not exist, a shape that does not match the bytes, ...
3. Decode the bytes by hand around the failure. Form a hypothesis, patch a **copy** of the protocol JSON in memory, and
   check the whole packet is read exactly (`size === bytes`). Do not patch files before this holds.
4. Fix the smallest set of files in `minecraft-data/data/pc/<version>/` (shared versions are listed in `dataPaths.json`).
5. Add the dump as `test/fixtures/<packet>_<version>_<source>.bin` and a test in `test/` that parses it with
   `createDeserializer` from `minecraft-protocol` and asserts the size. It must fail without the fix.
6. Record the fix in the changelog and `docs/operations/compatibility.md`; ask the owner to send it upstream.
