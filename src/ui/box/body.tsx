import cn from "@/lib/tailwind/cn";
import { BoxBodyProps } from "./types";

export default function Body({ className, ...props }: BoxBodyProps) {
  return <div {...props} className={cn(["flex size-full flex-col overflow-hidden", className])} />;
}
