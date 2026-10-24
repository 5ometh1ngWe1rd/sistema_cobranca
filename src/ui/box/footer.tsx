import { BoxFooterProps } from "./types";
import cn from "@/lib/tailwind/cn";

export default function Footer({ className, ...props }: BoxFooterProps) {
  return <div {...props} className={cn(["flex h-[max-content] w-full shrink-0", className])} />;
}
