import cn from "@/lib/tailwind/cn";
import * as RadixSelect from "@radix-ui/react-select";
import React from "react";
import { CheckIcon } from "../icon";
import { SelectItemProps } from "./select.types";

export default function Item({ children, className, ref, ...props }: SelectItemProps) {
  return (
    <RadixSelect.Item
      className={cn([
        "relative flex select-none rounded bg-transparent px-[2.4rem] py-[0.4rem] text-foreground outline-none transition-colors hover:bg-primary hover:text-light-foreground focus:bg-primary focus:text-light-foreground",
        className,
      ])}
      {...props}
      ref={ref}
    >
      <RadixSelect.ItemText>{children}</RadixSelect.ItemText>
      <RadixSelect.ItemIndicator className="absolute start-0 top-0 ms-2 flex h-full items-center">
        <CheckIcon />
      </RadixSelect.ItemIndicator>
    </RadixSelect.Item>
  );
}
