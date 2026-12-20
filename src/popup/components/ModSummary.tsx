import { useState } from "react";
import defaultCover from "@/assets/images/default_cover.jpg";
import type { ModInfo } from "@/shared/modInfo";
import ZzzField from "./ZzzField";

const ModSummary = ({ modInfo }: { modInfo: ModInfo }) => {
  const [failedUrls, setFailedUrls] = useState<ReadonlySet<string>>(() => new Set());
  const coverSrc =
    [modInfo.coverPreviewUrl, modInfo.coverImageLink, defaultCover].find(
      (url): url is string => typeof url === "string" && url.length > 0 && !failedUrls.has(url)
    ) ?? defaultCover;

  return (
    <section className="chess-background relative flex shrink-0 gap-3.5 rounded-2xl rounded-tr-md border-4 border-black bg-[#333] p-3.5 shadow-[1px_1px_2px_#fff2,-1px_-1px_2px_#0009]">
      <div className="relative h-[96px] w-[76px] shrink-0 overflow-hidden rounded-2xl border-[3px] border-black bg-black shadow-[1px_1px_1px_#fff2]">
        <img
          src={coverSrc}
          alt=""
          decoding="async"
          referrerPolicy="no-referrer"
          draggable={false}
          className="size-full object-cover"
          onError={() => {
            if (coverSrc !== defaultCover) {
              setFailedUrls((previous) => new Set(previous).add(coverSrc));
            }
          }}
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-3 py-0.5">
        <h2 className="truncate text-[17px] leading-tight font-bold text-white">{modInfo.modName}</h2>
        <ZzzField title="Character" content={modInfo.characterName ?? "None"} />
      </div>
    </section>
  );
};

export default ModSummary;
