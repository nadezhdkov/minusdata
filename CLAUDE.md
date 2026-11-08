# MinusData

@AGENTS.md

## Claude Code notes

- Reply in the language the user writes in; documentation and code stay in English.
- The main consumer is MinusVersion (`/home/hope/Documents/projects/minusversion`), which Exploitable
  (`/home/hope/Documents/projects/exploitable`, the QA bot platform) builds on. A fix here reaches them only after a
  release tag here and a dependency bump there, made from their own repositories.
- Repository: `https://github.com/nadezhdkov/minusdata` (**private**, like the Skycraft organization's repositories).
  Upstream: `https://github.com/PrismarineJS/node-minecraft-data` (remote `upstream`); its data lives in
  `https://github.com/PrismarineJS/minecraft-data`.
- A data bug is proven with a raw client and a real packet dump first (`fix-data` skill) before patching anything.
- Make architectural decisions durable: write or update an ADR instead of only explaining in chat.
