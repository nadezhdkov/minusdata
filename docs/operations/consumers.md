# Consumers

| Project | Dependency | Notes |
|---|---|---|
| [MinusVersion](https://github.com/SkycraftDevelopment/minusversion) | `"minecraft-data": "github:nadezhdkov/minusdata#v3.119.0-minus.1"` + `overrides` | Skycraft's bot library; Exploitable builds on it. |

## How to depend on it

```json
"dependencies": { "minecraft-data": "github:nadezhdkov/minusdata#v3.119.0-minus.1" },
"overrides": { "minecraft-data": "$minecraft-data" }
```

- The `overrides` entry makes `minecraft-protocol`, `prismarine-*` use the same copy. npm only reads `overrides` from the
  root project, so **a project that depends on MinusVersion repeats both lines** (ADR-0004).
- Pin a **tag**, never a branch. The repository is private: machines and CI need GitHub access to it (a token in CI),
  and npm 12 needs `allow-git=all`.
