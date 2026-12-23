# AGENTS.md

## Versioning

- Use a four-part version number: `major.minor.patch.build` (for example `0.0.0.9`).
- Each part must be a single digit from `0` to `9`.
- Increase the last part by one for each release. When a part is already `9`, reset it to `0` and increment the part to its left.
  - Example: the release after `0.0.0.9` is `0.0.1.0`, not `0.0.0.10`.
- The next planned version is `0.0.1.0`.
- Keep `package.json`, `package-lock.json`, and `public/manifest.json` versions in sync with the release version.
- Release packages must be named `PMM_Mod_Importer_v<version>.zip` (handled automatically by the release workflow).
