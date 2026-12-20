import { useState } from "react";
import wallpaper from "@/assets/images/wallpaper.jpg";
import { buildImportUrl } from "@/shared/importProtocol";
import type { ImportPayload } from "@/shared/modInfo";
import FileList from "./components/FileList";
import ImportFooter from "./components/ImportFooter";
import InvertedBWFilter from "./components/InvertedBWFilter";
import LoadingPanel from "./components/LoadingPanel";
import ModSummary from "./components/ModSummary";
import PopupHeader from "./components/PopupHeader";
import UnavailablePanel from "./components/UnavailablePanel";
import { useModInfo } from "./hooks/useModInfo";

const Popup = () => {
  const modInfoState = useModInfo();
  const [selected, setSelected] = useState<ReadonlySet<number>>(() => new Set());
  const [isImporting, setIsImporting] = useState(false);

  const handleToggle = (index: number) => {
    setSelected((previous) => {
      const next = new Set(previous);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  const handleImport = () => {
    if (modInfoState.status !== "ready" || isImporting || selected.size === 0) return;

    const { modInfo } = modInfoState;
    const payload: ImportPayload = {
      modName: modInfo.modName,
      modSource: modInfo.modSource,
      characterName: modInfo.characterName,
      coverImageLink: modInfo.coverImageLink,
      downloadLinks: modInfo.downloadLinks.filter((_, index) => selected.has(index)),
    };

    setIsImporting(true);
    window.open(buildImportUrl(payload));
  };

  return (
    <>
      <main className="relative flex w-[384px] flex-col overflow-hidden bg-[#141414]">
        <div
          className="pointer-events-none absolute inset-0 scale-105 bg-cover bg-center blur-[3px]"
          style={{ backgroundImage: `url(${wallpaper})` }}
        />
        <div className="pointer-events-none absolute inset-0 bg-black/45" />

        <div className="relative flex max-h-[600px] flex-col">
          <PopupHeader />

          <div className="no-scrollbar flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4">
            {modInfoState.status === "loading" && <LoadingPanel />}
            {modInfoState.status === "unavailable" && <UnavailablePanel />}
            {modInfoState.status === "ready" && (
              <>
                <ModSummary modInfo={modInfoState.modInfo} />
                <FileList files={modInfoState.modInfo.downloadLinks} selected={selected} onToggle={handleToggle} />
              </>
            )}
          </div>

          {modInfoState.status === "ready" && (
            <ImportFooter selectedCount={selected.size} isImporting={isImporting} onImport={handleImport} />
          )}
        </div>
      </main>
      <InvertedBWFilter />
    </>
  );
};

export default Popup;
