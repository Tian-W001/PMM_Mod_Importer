import clsx from "clsx";
import type { ReactNode } from "react";
import styles from "./DecoratedTitle.module.css";

const DecoratedTitle = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={clsx(styles.title, className)}>{children}</div>
);

export default DecoratedTitle;
