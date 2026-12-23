# AGENTS.md

## Versioning

- Version numbers are simple incrementing dotted numbers; they do not carry semantic-version meaning.
- Each part is a single digit (`0`–`9`). When a part would pass `9`, carry to the left: `0.0.0.9` → `0.0.1.0`.
- The next version is `0.0.1.0`.
- Keep `package.json`, `package-lock.json`, and `public/manifest.json` versions in sync.
- Release packages are named `PMM_Mod_Importer_v<version>.zip`.
