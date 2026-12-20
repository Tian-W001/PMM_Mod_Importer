import type { ButtonHTMLAttributes, ReactNode } from "react";
import clsx from "clsx";
import DownloadIcon from "@/assets/icons/Download.png";
import RefreshIcon from "@/assets/icons/Refresh.png";
import styles from "./ZzzButton.module.css";

const iconMap = {
  Download: DownloadIcon,
  Refresh: RefreshIcon,
} as const;

export type ZzzButtonIcon = keyof typeof iconMap;

interface ZzzButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  icon?: ZzzButtonIcon;
  className?: string;
  iconClassName?: string;
  children?: ReactNode;
}

const ZzzButton = ({ icon, className, iconClassName, children, disabled, ...buttonProps }: ZzzButtonProps) => (
  <button
    type="button"
    disabled={disabled}
    className={clsx(
      styles.button,
      "group/zzz-button hover:bg-zzzYellow relative flex h-11 cursor-pointer items-center overflow-hidden rounded-full bg-[#111] font-bold ring-2 ring-black transition-colors not-hover:bg-size-[4px_4px] not-hover:text-white hover:text-black disabled:pointer-events-none disabled:opacity-50",
      children ? "w-full" : "aspect-square",
      className
    )}
    {...buttonProps}
  >
    <div className="chess-background absolute top-0 left-0 size-full overflow-hidden rounded-full bg-transparent inset-shadow-[1px_1px_2px_#fff3,0_0_0_4px_#333] group-hover/zzz-button:inset-shadow-[0_0_0_0_#0000]" />
    {icon && (
      <div className="aspect-square h-full rounded-full p-3 inset-ring-4 inset-ring-[#333] group-hover/zzz-button:inset-ring-0">
        <img
          src={iconMap[icon]}
          alt=""
          draggable={false}
          className={clsx(
            "h-full object-contain",
            !disabled && "group-hover/zzz-button:filter-[url(#color-inverted-binary)]",
            iconClassName
          )}
        />
      </div>
    )}
    {children && <div className={clsx("flex-1 truncate", icon ? "mr-4" : "mx-4")}>{children}</div>}
  </button>
);

export default ZzzButton;
