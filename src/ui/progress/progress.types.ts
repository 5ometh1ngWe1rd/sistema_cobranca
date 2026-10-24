import { ReactNode } from "react";

export type ProgressBarProps = { children?: ReactNode; className?: string };
export type ProgressBarIndicatorProps = { value: number; className?: string; visibleValue?: boolean };
