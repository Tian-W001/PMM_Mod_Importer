import type { DownloadLink, ModInfo } from "@/shared/modInfo";
import { characterNameMap } from "./characterNameMap";

const MOD_PAGE_SUFFIX = /\s*-\s*A Mod for Zenless Zone Zero\.?\s*$/i;

const normalizeText = (value: string): string => value.trim().replace(/\t/g, "");

const normalizeModName = (value: string): string => normalizeText(value).replace(MOD_PAGE_SUFFIX, "").trim();

const isHttpUrl = (value: string | null | undefined): value is string => {
  if (!value) return false;

  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
};

const readRenderedText = (element: HTMLElement | null): string => {
  if (!element) return "";
  return element.innerText || element.textContent || "";
};

export const getCharacterName = (doc: Document): string | null => {
  const categoryModule = doc.querySelector("#CategoryModule");
  if (!categoryModule) return null;

  let subCategory: string | null = null;
  let superCategory: string | null = null;

  categoryModule.querySelectorAll("dt").forEach((term) => {
    const label = term.textContent?.trim() ?? "";
    const description = term.nextElementSibling;

    if (description && description.tagName === "DD") {
      const value = description.querySelector("span")?.textContent?.trim() ?? null;
      if (label === "Sub-category") {
        subCategory = value;
      } else if (label === "Super-category") {
        superCategory = value;
      }
    }
  });

  if (superCategory !== "Character Skins") return null;
  if (!subCategory) return "Unknown";

  return characterNameMap[subCategory] ?? "Unknown";
};

export const extractModInfo = (doc: Document, sourceUrl: string): ModInfo | null => {
  const pageTitle = doc.querySelector("#PageTitle");
  const modName = normalizeModName(pageTitle?.textContent ?? "");
  const coverPreview = doc.querySelector<HTMLAnchorElement>("#ScreenshotsModule .PrimaryPreview");
  const coverPreviewImage = coverPreview?.querySelector<HTMLImageElement>("img");
  const coverImageLink = coverPreview?.href || null;
  const loadedPreviewUrl = coverPreviewImage?.currentSrc || coverPreviewImage?.src || null;
  const filesModule = doc.querySelector("#FilesModule");

  if (!filesModule) return null;

  const downloadLinks: DownloadLink[] = [];

  filesModule.querySelectorAll("li.File.Flow").forEach((fileItem) => {
    const filenameElement = fileItem.querySelector<HTMLElement>(".FileName");
    const filename = normalizeText(readRenderedText(filenameElement)) || "Unknown File";

    const downloadLink = Array.from(fileItem.querySelectorAll<HTMLAnchorElement>("a.DownloadLink")).find((anchor) =>
      readRenderedText(anchor).includes("Download")
    );

    if (downloadLink) {
      downloadLinks.push({
        filename,
        href: downloadLink.href,
      });
    }
  });

  return {
    modName,
    modSource: sourceUrl,
    characterName: getCharacterName(doc),
    coverImageLink,
    coverPreviewUrl: isHttpUrl(loadedPreviewUrl) ? loadedPreviewUrl : coverImageLink,
    downloadLinks,
  };
};
