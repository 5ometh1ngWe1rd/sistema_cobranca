import { DialogFooterProps } from "./types";
import cn from "@/lib/tailwind/cn";

export default function Footer(props: DialogFooterProps) {
  return (
    <div
      className={cn([
        "flex h-[5rem] w-full shrink-0 items-center gap-xs border-t border-neutral px-sm",
        props.className,
      ])}
    >
      {props.children}
    </div>
  );
}
