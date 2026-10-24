import { BoxSubContentProps } from "./types";
import cn from "@/lib/tailwind/cn";

export default function SubContent({ className, ...props }: BoxSubContentProps) {
  return <div {...props} className={cn(["flex w-full", className])} />;
}
