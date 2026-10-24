import cn from "@/lib/tailwind/cn";
import { DialogBodyProps } from "./dialog.types";

export default function Body({ className, ...props }: DialogBodyProps) {
  return (
    <div className={cn(["flex size-full flex-col gap-xs overflow-hidden p-sm", className])}>
      {props.children}
    </div>
  );
}
