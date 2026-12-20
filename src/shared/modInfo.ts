export interface DownloadLink {
  filename: string;
  href: string;
}

export interface ModInfo {
  modName: string;
  modSource: string;
  characterName: string | null;
  coverImageLink: string | null;
  coverPreviewUrl: string | null;
  downloadLinks: DownloadLink[];
}

export interface ImportPayload {
  modName: string;
  modSource: string;
  characterName: string | null;
  coverImageLink: string | null;
  downloadLinks: DownloadLink[];
}
