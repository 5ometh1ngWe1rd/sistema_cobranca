import cn from "@/lib/tailwind/cn";
import { BoxContentProps } from "./types";

export default function Content({ className, ...props }: BoxContentProps) {
  return <div {...props} className={cn(["flex", className])} />;
}
