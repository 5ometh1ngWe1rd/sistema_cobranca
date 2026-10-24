import React, { ReactNode, Ref } from "react";

export type IconButtonProps = {
  "aria-label"?: string;
  "aria-haspopup"?: "menu" | "listbox" | "tree" | "grid" | "dialog";
  "aria-expanded"?: "true" | "false";
  "aria-controls"?: string;
  "data-state"?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  children?: ReactNode;
  className?: string;
  variant?: "dark" | "ghost" | "light-dark" | "primary";
  ref?: Ref<HTMLButtonElement>;
};
