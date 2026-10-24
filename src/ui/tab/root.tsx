import cn from "@/lib/tailwind/cn";
import React from "react";

import { DataTestId } from "@/types/data-test.types";
import { TabRootProps } from "./tabs.types";

import * as Tabs from "@radix-ui/react-tabs";

export default function Root({ className, defaultValue, children }: TabRootProps) {
  return (
    <Tabs.Root
      data-test={DataTestId.TAB_ROOT}
      className={cn(["flex h-[2.813rem] w-[max-content] rounded-sm bg-neutral-background p-1 shadow-inner", className])}
      defaultValue={defaultValue}
    >
      {children}
    </Tabs.Root>
  );
}
