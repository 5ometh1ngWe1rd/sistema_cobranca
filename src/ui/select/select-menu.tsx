import cn from "@/lib/tailwind/cn";
import * as RadixSelect from "@radix-ui/react-select";
import React from "react";
import { ChevronDownIcon, ChevronUpIcon } from "../icon";
import { SelectMenuProps } from "./select.types";
import { DataTestId } from "@/types/data-test.types";

export default function Menu({ className, ...props }: SelectMenuProps) {
  return (
    <RadixSelect.Portal>
      <RadixSelect.Content
        data-test={DataTestId.SELECT_MENU}
        className={cn(["rounded-xs border border-neutral bg-background text-md text-foreground shadow-lg", className])}
      >
        <RadixSelect.ScrollUpButton className="flex w-full justify-center border-b p-[0.4rem] text-primary-foreground">
          <ChevronUpIcon />
        </RadixSelect.ScrollUpButton>
        <RadixSelect.Viewport {...props} />
        <RadixSelect.ScrollDownButton className="flex w-full justify-center border-t p-[0.4rem] text-primary-foreground">
          <ChevronDownIcon />
        </RadixSelect.ScrollDownButton>
      </RadixSelect.Content>
    </RadixSelect.Portal>
  );
}
