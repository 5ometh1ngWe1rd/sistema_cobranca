import cn from "@/lib/tailwind/cn";
import { DialogFooterProps } from "./dialog.types";

export default function Footer(props: DialogFooterProps) {
  return (
    <div
      className={cn([
        "flex h-[5rem] w-full shrink-0 items-center gap-xs border-t px-sm border-neutral",
        props.className,
      ])}
    >
      {props.children}
    </div>
  );
}
