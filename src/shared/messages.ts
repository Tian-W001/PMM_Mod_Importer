import type { ModInfo } from "./modInfo";

export const GET_MOD_INFO = "GET_MOD_INFO" as const;

export interface GetModInfoMessage {
  type: typeof GET_MOD_INFO;
}

export type GetModInfoResponse = ModInfo | null;

export const isGetModInfoMessage = (message: unknown): message is GetModInfoMessage =>
  typeof message === "object" && message !== null && (message as { type?: unknown }).type === GET_MOD_INFO;
