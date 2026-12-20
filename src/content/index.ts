import { isGetModInfoMessage, type GetModInfoResponse } from "@/shared/messages";
import { extractModInfo } from "./extractModInfo";

chrome.runtime.onMessage.addListener((message: unknown, _sender, sendResponse) => {
  if (!isGetModInfoMessage(message)) return;

  const response: GetModInfoResponse = extractModInfo(document, location.href);
  sendResponse(response);
});
