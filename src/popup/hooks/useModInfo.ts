import { useEffect, useState } from "react";
import { GET_MOD_INFO, type GetModInfoMessage, type GetModInfoResponse } from "@/shared/messages";
import type { ModInfo } from "@/shared/modInfo";

export type ModInfoState =
  | { status: "loading"; modInfo: null }
  | { status: "ready"; modInfo: ModInfo }
  | { status: "unavailable"; modInfo: null };

const REQUEST: GetModInfoMessage = { type: GET_MOD_INFO };

export const useModInfo = (): ModInfoState => {
  const [state, setState] = useState<ModInfoState>({ status: "loading", modInfo: null });

  useEffect(() => {
    let cancelled = false;

    const loadModInfo = async () => {
      try {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        if (!tab?.id) throw new Error("No active tab found");

        const modInfo = (await chrome.tabs.sendMessage(tab.id, REQUEST)) as GetModInfoResponse;
        if (cancelled) return;

        if (!modInfo || modInfo.downloadLinks.length === 0) {
          setState({ status: "unavailable", modInfo: null });
          return;
        }

        setState({ status: "ready", modInfo });
      } catch {
        if (!cancelled) {
          setState({ status: "unavailable", modInfo: null });
        }
      }
    };

    void loadModInfo();

    return () => {
      cancelled = true;
    };
  }, []);

  return state;
};
