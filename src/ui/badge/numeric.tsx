import { BadgeNumericProps } from "./types";
import cn from "@/lib/tailwind/cn";

export default function Numeric({ className, value, ...props }: BadgeNumericProps) {
  return (
    <span
      {...props}
      className={cn([
        "absolute end-0 top-0 min-h-7 min-w-7 -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full bg-danger-background text-danger-foreground",
        className,
      ])}
    >
      {value > 99 ? "+99" : value}
    </span>
  );
}
