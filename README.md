# PMM Mod Importer

The Chrome extension for [PeakyModManager_v3](https://github.com/Tian-W001/PeakyModManager_v3). It reads a GameBanana mod page, lets you choose the files to import, and opens PeakyModManager through the `peakymodmanager://import` protocol.

## Install

Install directly from the Chrome Web Store:

**[PMM Mod Importer on Chrome Web Store](https://chromewebstore.google.com/detail/peakymodmanager-mod-impor/caojlmjgfoaimbaaoiiopakmngclgich)**

Normal users do **not** need to build the project or use "Load unpacked". Building locally is only for development and testing.

## Requirements

For normal use:

- Google Chrome
- [PeakyModManager_v3](https://github.com/Tian-W001/PeakyModManager_v3)

For local development:

- Node.js 22.12+ (Node 24 recommended)
- npm

## Build

```bash
npm install
npm run build
```

The unpacked extension is generated in `dist/`.

## Local Development Install (Optional)

Only needed if you want to test local changes instead of installing from the Chrome Web Store:

1. Run `npm install` and `npm run build`.
2. Open `chrome://extensions`.
3. Enable **Developer mode**.
4. Click **Load unpacked** and select the `dist` folder.
5. Open a GameBanana mod page, then click the **PeakyModManager Mod Importer** toolbar icon.

## Usage

1. Open a GameBanana mod page that has downloadable files.
2. Click the extension icon.
3. Tick the files you want to import.
4. Click **Import**. PeakyModManager will open and start downloading the selected files.

## Scripts

| Command                | Description                                                 |
| ---------------------- | ----------------------------------------------------------- |
| `npm run build`        | Type-check, build the popup and content script into `dist/` |
| `npm run typecheck`    | Run TypeScript type checking                                |
| `npm run lint`         | Run ESLint                                                  |
| `npm run format`       | Format the project with Prettier                            |
| `npm run format:check` | Check formatting without writing files                      |
| `npm test`             | Run Vitest tests                                            |

## Project Structure

```text
.
├─ public/
│  ├─ manifest.json              # Chrome extension manifest (MV3)
│  └─ icon128.png                # Extension icon
├─ src/
│  ├─ assets/                    # Fonts, icons and images shared with PMM's visual style
│  ├─ content/
│  │  ├─ characterNameMap.ts     # GameBanana character name → PMM character nickname
│  │  ├─ extractModInfo.ts       # GameBanana page parsing
│  │  └─ index.ts                # Content script message listener
│  ├─ popup/
│  │  ├─ components/             # PMM-style UI components
│  │  ├─ hooks/useModInfo.ts     # Requests mod info from the active tab
│  │  ├─ Popup.tsx               # Popup state and layout
│  │  └─ main.tsx                # Popup entry point
│  ├─ shared/
│  │  ├─ importProtocol.ts       # Builds the peakymodmanager:// import URL
│  │  ├─ messages.ts             # Content script message types
│  │  └─ modInfo.ts              # Mod info and import payload types
│  └─ styles/global.css          # Tailwind theme, PMM fonts and utility styles
├─ tests/                        # Vitest unit tests
├─ popup.html                    # Popup document
├─ vite.config.ts                # Popup build
└─ vite.content.config.ts        # Content script build (IIFE)
```

## Import Payload

The popup sends the selected files to PeakyModManager through:

```text
peakymodmanager://import?data=<base64-encoded JSON>
```

The JSON payload keeps the format expected by PeakyModManager:

```ts
interface ImportPayload {
  modName: string;
  modSource: string;
  characterName: string | null;
  coverImageLink: string | null;
  downloadLinks: Array<{ filename: string; href: string }>;
}
```

## Release Packaging

The `Package PMM Mod Importer` GitHub Actions workflow is started manually from the Actions tab. Enter the release version (for example `0.0.1.0`; a leading `v` is optional). Version parts are single digits, so the release after `0.0.0.9` is `0.0.1.0`. The workflow validates the version and checks that the tag does not already exist, writes the version to `public/manifest.json`, builds and packages the extension as `PMM_Mod_Importer_v<version>.zip`, and creates a GitHub release tagged `v<version>`.
