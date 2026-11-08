# Environment

- **Consumers** (read-only from here): `/home/hope/Documents/projects/minusversion` and
  `/home/hope/Documents/projects/exploitable`. To try a branch in MinusVersion, work in a scratch copy or a branch of
  that repository with `"overrides": { "minecraft-data": "$minecraft-data" }` and a `github:nadezhdkov/minusdata#<ref>`
  dependency; never edit their files from here.
- **Local Minecraft servers** for raw-client dumps (owned by other projects, connect as a player only):
  Exploitable's Paper 26.3 + Via on `localhost:25570`, Aether 1.8.8 on `localhost:25571`, the Criativo dev server on
  `localhost:25565`. Servers refuse rapid reconnects: wait about 5 s between joins.
- **npm 12** blocks git dependencies by default (`allow-git = none`): installing this package from GitHub needs
  `--allow-git=all` (or `allow-git=all` in `.npmrc`) and credentials for the private repository.
- The package is about 500 MB installed (Bedrock data is 394 MB of it); installs take a minute.
