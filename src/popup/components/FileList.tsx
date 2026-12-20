import type { DownloadLink } from "@/shared/modInfo";
import FileOption from "./FileOption";

interface FileListProps {
  files: DownloadLink[];
  selected: ReadonlySet<number>;
  onToggle: (index: number) => void;
}

const FileList = ({ files, selected, onToggle }: FileListProps) => (
  <section className="flex flex-col gap-2">
    <div className="flex items-center justify-between gap-2 px-1.5">
      <h3 className="text-sm font-bold text-white">Download Files</h3>
      <span className="text-xs font-bold text-[#999]">
        {selected.size} / {files.length} selected
      </span>
    </div>
    <div className="flex flex-col gap-2 rounded-[26px] bg-black/25 p-2 ring-1 ring-white/5">
      {files.map((file, index) => (
        <FileOption
          key={`${index}-${file.href}`}
          file={file}
          index={index}
          checked={selected.has(index)}
          onToggle={onToggle}
        />
      ))}
    </div>
  </section>
);

export default FileList;
