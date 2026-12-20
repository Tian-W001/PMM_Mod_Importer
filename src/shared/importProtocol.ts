import type { ImportPayload } from "./modInfo";

const IMPORT_PROTOCOL_URL = "peakymodmanager://import";
const BASE64_CHUNK_SIZE = 0x8000;

const encodeUtf8ToBase64 = (value: string): string => {
  const bytes = new TextEncoder().encode(value);
  let binary = "";

  for (let offset = 0; offset < bytes.length; offset += BASE64_CHUNK_SIZE) {
    const chunk = bytes.subarray(offset, offset + BASE64_CHUNK_SIZE);
    binary += String.fromCharCode(...chunk);
  }

  return btoa(binary);
};

export const buildImportUrl = (payload: ImportPayload): string => {
  const base64 = encodeUtf8ToBase64(JSON.stringify(payload));
  return `${IMPORT_PROTOCOL_URL}?data=${encodeURIComponent(base64)}`;
};
