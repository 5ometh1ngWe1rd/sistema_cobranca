import { colorByVariant } from "../types";
import { BadgeTextProps } from "./types";
import cn from "@/lib/tailwind/cn";

export default function Text({ className, variant, ...props }: BadgeTextProps) {
  return (
    <span {...props} className={cn(["rounded-full border px-sm", colorByVariant[variant ?? "primary"], className])} />
  );
}
