# Releasing

Skill: [`release`](../../.agents/skills/release/SKILL.md). Versions: [ADR-0002](../decisions/0002-version-line.md).

1. Owner approves; `minus` is green and up to date.
2. Branch `chore/release-<version>`: set `package.json` `version`, finish `changelog/<version>.md`, draft PR.
3. After the merge: `git tag -a v<version> -m "MinusData <version>"` and `git push origin v<version>`.
4. Consumers bump `"minecraft-data": "github:nadezhdkov/minusdata#v<version>"` in their own repositories.
