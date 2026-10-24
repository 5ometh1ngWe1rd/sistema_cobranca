import { ReactNode } from "react";

export type RootProps = { className?: string; "aria-label"?: string; children?: ReactNode };
export type ListProps = { className?: string; children?: ReactNode };
export type LinkProps = {
  className?: string;
  href: string;
  children?: ReactNode;
  variant?: "light-primary";
};
