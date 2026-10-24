import * as Popover from "@radix-ui/react-popover";
import { ReactNode } from "react";

export type PopoverRootProps = Popover.PopoverProps;
export type PopoverTriggerProps = Popover.PopoverTriggerProps;
export type PopoverContentProps = {
  sideOffset?: number;
  className?: string;
} & Popover.PopoverContentProps;
export type PopoverCloseProps = Popover.PopoverCloseProps;
