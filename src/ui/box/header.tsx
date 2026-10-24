import { BoxHeaderProps } from "./types";
import cn from "@/lib/tailwind/cn";

export default function Header({ className, ...props }: BoxHeaderProps) {
  return <div {...props} className={cn(["flex h-[max-content] w-full shrink-0", className])} />;
}
