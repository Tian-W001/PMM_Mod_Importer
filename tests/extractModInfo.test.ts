// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest";
import { extractModInfo, getCharacterName } from "@/content/extractModInfo";

const SOURCE_URL = "https://gamebanana.com/mods/123456";
const COVER_URL = "https://images.example/cover-full.jpg";
const COVER_THUMBNAIL_URL = "https://images.example/cover-thumb.jpg";

const buildPage = ({
  title = "Casual Comfort - Neko",
  superCategory = "Character Skins",
  subCategory = "Nekomiya Mana",
  includeCategory = true,
  includeFiles = true,
  includeCover = true,
  coverImageSrc = COVER_THUMBNAIL_URL,
}: {
  title?: string;
  superCategory?: string;
  subCategory?: string;
  includeCategory?: boolean;
  includeFiles?: boolean;
  includeCover?: boolean;
  coverImageSrc?: string | null;
} = {}) => {
  document.body.innerHTML = `
    <h1 id="PageTitle">${title}</h1>
    ${
      includeCategory
        ? `<div id="CategoryModule">
            <dl>
              <dt>Super-category</dt><dd><span>${superCategory}</span></dd>
              <dt>Sub-category</dt><dd><span>${subCategory}</span></dd>
            </dl>
          </div>`
        : ""
    }
    ${
      includeCover
        ? `<div id="ScreenshotsModule">
            <a class="PrimaryPreview" href="${COVER_URL}">
              ${coverImageSrc === null ? "Preview" : `<img src="${coverImageSrc}" alt="Preview" />`}
            </a>
          </div>`
        : ""
    }
    ${
      includeFiles
        ? `<div id="FilesModule">
            <ul>
              <li class="File Flow">
                <span class="FileName">\tCasual Comfort.zip\t</span>
                <a class="DownloadLink" href="https://gamebanana.com/dl/1">Download</a>
              </li>
              <li class="File Flow">
                <span class="FileName">Optional Addon.7z</span>
                <a class="DownloadLink" href="https://gamebanana.com/dl/2">Download (mirror)</a>
              </li>
              <li class="File Flow">
                <span class="FileName">No Download Link.zip</span>
                <a class="DownloadLink" href="https://gamebanana.com/dl/3">Preview</a>
              </li>
            </ul>
          </div>`
        : ""
    }
  `;
};

beforeEach(() => {
  document.body.innerHTML = "";
});

describe("getCharacterName", () => {
  it("maps a GameBanana sub-category to the PMM character name", () => {
    buildPage({ subCategory: "Nekomiya Mana" });
    expect(getCharacterName(document)).toBe("Nekomata");
  });

  it("falls back to Unknown for unmapped character skins", () => {
    buildPage({ subCategory: "A Brand New Character" });
    expect(getCharacterName(document)).toBe("Unknown");
  });

  it("returns null when the mod is not a character skin", () => {
    buildPage({ superCategory: "Gameplay Mods" });
    expect(getCharacterName(document)).toBeNull();
  });

  it("returns null when the category module is missing", () => {
    buildPage({ includeCategory: false });
    expect(getCharacterName(document)).toBeNull();
  });

  it("keeps the latest PMM character mappings", () => {
    buildPage({ subCategory: "Phoenix Reffaella" });
    expect(getCharacterName(document)).toBe("Phoenix");

    buildPage({ subCategory: "Severian Lowell" });
    expect(getCharacterName(document)).toBe("Severian");

    buildPage({ subCategory: "Sunbringer" });
    expect(getCharacterName(document)).toBe("Eldreda");

    buildPage({ subCategory: "Robin" });
    expect(getCharacterName(document)).toBe("Robin");

    buildPage({ subCategory: "Kafka" });
    expect(getCharacterName(document)).toBe("Kafka");
  });
});

describe("extractModInfo", () => {
  it("extracts the mod summary and every download link", () => {
    buildPage({ title: "\tCasual Comfort - Neko\t" });

    expect(extractModInfo(document, SOURCE_URL)).toEqual({
      modName: "Casual Comfort - Neko",
      modSource: SOURCE_URL,
      characterName: "Nekomata",
      coverImageLink: COVER_URL,
      coverPreviewUrl: COVER_THUMBNAIL_URL,
      downloadLinks: [
        { filename: "Casual Comfort.zip", href: "https://gamebanana.com/dl/1" },
        { filename: "Optional Addon.7z", href: "https://gamebanana.com/dl/2" },
      ],
    });
  });

  it("strips the fixed GameBanana page subtitle from the mod title", () => {
    buildPage({ title: "Casual Comfort - Neko - A Mod for Zenless Zone Zero." });
    expect(extractModInfo(document, SOURCE_URL)?.modName).toBe("Casual Comfort - Neko");

    buildPage({ title: "Casual Comfort - Neko\n- A Mod for Zenless Zone Zero" });
    expect(extractModInfo(document, SOURCE_URL)?.modName).toBe("Casual Comfort - Neko");

    buildPage({ title: "Casual Comfort - Neko" });
    expect(extractModInfo(document, SOURCE_URL)?.modName).toBe("Casual Comfort - Neko");
  });

  it("uses safe defaults for missing optional page data", () => {
    buildPage({ includeCover: false, includeCategory: false, title: "" });

    expect(extractModInfo(document, SOURCE_URL)).toEqual({
      modName: "",
      modSource: SOURCE_URL,
      characterName: null,
      coverImageLink: null,
      coverPreviewUrl: null,
      downloadLinks: [
        { filename: "Casual Comfort.zip", href: "https://gamebanana.com/dl/1" },
        { filename: "Optional Addon.7z", href: "https://gamebanana.com/dl/2" },
      ],
    });
  });

  it("falls back to the full cover URL when the preview image is missing", () => {
    buildPage({ coverImageSrc: null });

    const modInfo = extractModInfo(document, SOURCE_URL);

    expect(modInfo?.coverImageLink).toBe(COVER_URL);
    expect(modInfo?.coverPreviewUrl).toBe(COVER_URL);
  });

  it("ignores non-http preview image placeholders", () => {
    buildPage({ coverImageSrc: "data:image/gif;base64,R0lGODlhAQABAAAAACw=" });

    const modInfo = extractModInfo(document, SOURCE_URL);

    expect(modInfo?.coverImageLink).toBe(COVER_URL);
    expect(modInfo?.coverPreviewUrl).toBe(COVER_URL);
  });

  it("falls back to Unknown File when a file name is missing", () => {
    document.body.innerHTML = `
      <h1 id="PageTitle">Unnamed Files</h1>
      <div id="FilesModule">
        <ul>
          <li class="File Flow">
            <a class="DownloadLink" href="https://gamebanana.com/dl/9">Download</a>
          </li>
        </ul>
      </div>
    `;

    expect(extractModInfo(document, SOURCE_URL)?.downloadLinks).toEqual([
      { filename: "Unknown File", href: "https://gamebanana.com/dl/9" },
    ]);
  });

  it("returns null when the files module is missing", () => {
    buildPage({ includeFiles: false });
    expect(extractModInfo(document, SOURCE_URL)).toBeNull();
  });

  it("returns an empty download list when the files module has no valid links", () => {
    document.body.innerHTML = `
      <h1 id="PageTitle">Empty Mod</h1>
      <div id="FilesModule"><ul></ul></div>
    `;

    expect(extractModInfo(document, SOURCE_URL)?.downloadLinks).toEqual([]);
  });
});
