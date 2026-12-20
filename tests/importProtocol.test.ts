import { describe, expect, it } from "vitest";
import { buildImportUrl } from "@/shared/importProtocol";
import { GET_MOD_INFO, isGetModInfoMessage } from "@/shared/messages";
import type { ImportPayload } from "@/shared/modInfo";

const decodeImportUrl = (url: string): { payload: ImportPayload; encoded: string } => {
  const parsedUrl = new URL(url);
  expect(parsedUrl.protocol).toBe("peakymodmanager:");
  expect(parsedUrl.host).toBe("import");

  const encoded = parsedUrl.searchParams.get("data");
  expect(encoded).toBeTruthy();

  const data = decodeURIComponent(encoded as string);
  return {
    encoded: data,
    payload: JSON.parse(Buffer.from(data, "base64").toString("utf-8")) as ImportPayload,
  };
};

describe("buildImportUrl", () => {
  it("encodes the selected files into the PMM import protocol", () => {
    const payload: ImportPayload = {
      modName: "Casual Comfort - Neko",
      modSource: "https://gamebanana.com/mods/123456",
      characterName: "Nekomata",
      coverImageLink: "https://images.example/cover.jpg",
      downloadLinks: [{ filename: "Casual Comfort.zip", href: "https://gamebanana.com/dl/1" }],
    };

    const url = buildImportUrl(payload);

    expect(url.startsWith("peakymodmanager://import?data=")).toBe(true);
    expect(decodeImportUrl(url).payload).toEqual(payload);
  });

  it("round-trips UTF-8 file names and matches standard base64 encoding", () => {
    const payload: ImportPayload = {
      modName: "日本語のMod",
      modSource: "https://gamebanana.com/mods/987654",
      characterName: null,
      coverImageLink: null,
      downloadLinks: [
        { filename: "日本語ファイル.zip", href: "https://gamebanana.com/dl/2" },
        { filename: "édition spéciale.7z", href: "https://gamebanana.com/dl/3" },
      ],
    };

    const url = buildImportUrl(payload);
    const { encoded, payload: decoded } = decodeImportUrl(url);

    expect(encoded).toBe(Buffer.from(JSON.stringify(payload), "utf-8").toString("base64"));
    expect(decoded).toEqual(payload);
  });

  it("encodes large payloads without overflowing the call stack", () => {
    const payload: ImportPayload = {
      modName: "Large Payload",
      modSource: "https://gamebanana.com/mods/1",
      characterName: "Unknown",
      coverImageLink: null,
      downloadLinks: [{ filename: `${"a".repeat(40_000)}.zip`, href: "https://gamebanana.com/dl/4" }],
    };

    const url = buildImportUrl(payload);
    const { encoded, payload: decoded } = decodeImportUrl(url);

    expect(encoded).toBe(Buffer.from(JSON.stringify(payload), "utf-8").toString("base64"));
    expect(decoded.downloadLinks[0].filename).toHaveLength(40_004);
  });
});

describe("isGetModInfoMessage", () => {
  it("accepts only the GET_MOD_INFO message", () => {
    expect(isGetModInfoMessage({ type: GET_MOD_INFO })).toBe(true);
    expect(isGetModInfoMessage({ type: "OTHER" })).toBe(false);
    expect(isGetModInfoMessage(null)).toBe(false);
    expect(isGetModInfoMessage("GET_MOD_INFO")).toBe(false);
  });
});
