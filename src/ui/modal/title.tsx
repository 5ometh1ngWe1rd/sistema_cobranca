import cn from "@/lib/tailwind/cn";
import { DialogTitleProps } from "./types";
import { Dialog } from "radix-ui";

export default function Title({ className, ...props }: DialogTitleProps) {
  return (
    <Dialog.Title
      {...props}
      className={cn([
        "h-min-[max-content] flex w-full shrink-0 items-center border-b border-neutral px-sm py-sm text-lg font-bold",
        className,
      ])}
    />
  );
}
