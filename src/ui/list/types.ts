import React, { AriaRole,  ReactNode } from "react";

export type ListProps = {
  id?: string;
  className?: string;
  role?: AriaRole;
  "aria-label"?: string;
  children?: ReactNode; 
};
export type ListItemProps = {
  className?: string;
  role?: AriaRole;
  id?: string;
  children?: ReactNode;
  onMouseEnter?: (e: React.MouseEvent<HTMLLIElement>) => void;
  onMouseLeave?: (e: React.MouseEvent<HTMLLIElement>) => void;
  onClick?: (e: React.MouseEvent<HTMLLIElement>) => void;
};
export type ListItemFullSectionProps = { className?: string; children?: ReactNode };
