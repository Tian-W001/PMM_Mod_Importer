import clsx from "clsx";
import HookEmptyIcon from "@/assets/icons/HookEmpty.png";
import HookIcon from "@/assets/icons/Hook.png";
import type { DownloadLink } from "@/shared/modInfo";

interface FileOptionProps {
  file: DownloadLink;
  index: number;
  checked: boolean;
  onToggle: (index: number) => void;
}

const FileOption = ({ file, index, checked, onToggle }: FileOptionProps) => (
  <label
    className={clsx(
      "group relative flex cursor-pointer items-center gap-3 rounded-2xl px-3 py-2.5 shadow-[1px_1px_1px_#fff2] transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-white has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-[#1b1b1b]",
      checked ? "bg-zzzYellow text-black" : "bg-black text-white hover:bg-[#1c1c1c]"
    )}
  >
    <input type="checkbox" className="sr-only" checked={checked} onChange={() => onToggle(index)} />
    <img src={checked ? HookIcon : HookEmptyIcon} alt="" draggable={false} className="size-6 shrink-0 object-contain" />
    <span className="min-w-0 flex-1 truncate text-sm font-bold">{file.filename}</span>
  </label>
);

export default FileOption;
