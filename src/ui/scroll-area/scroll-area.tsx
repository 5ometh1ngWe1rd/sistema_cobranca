import cn from "@/lib/tailwind/cn";
import React from "react";

import { ScrollAreaProps } from "./scroll-area.types";

import * as RadixScrollArea from "@radix-ui/react-scroll-area";

export default function ScrollArea(props: ScrollAreaProps) {
  const classNameByVariant = props.variant === "light" ? "bg-background/50" : "bg-foreground/15";

  return (
    <RadixScrollArea.Root className={cn(["flex size-full flex-col overflow-hidden", props.className])}>
      <RadixScrollArea.Viewport className="flex size-full border-inherit [&>*]:w-full ">
        {props.children}
      </RadixScrollArea.Viewport>
      <RadixScrollArea.Scrollbar className="flex touch-none select-none p-2 transition-colors" orientation="vertical">
        <RadixScrollArea.Thumb className={cn(["relative !w-[0.375rem] flex-1 rounded-full", classNameByVariant])} />
      </RadixScrollArea.Scrollbar>
      <RadixScrollArea.Scrollbar className="flex touch-none select-none p-2 transition-colors" orientation="horizontal">
        <RadixScrollArea.Thumb className={cn(["relative !h-[0.375rem] rounded-full", classNameByVariant])} />
      </RadixScrollArea.Scrollbar>
      <RadixScrollArea.Corner />
    </RadixScrollArea.Root>
  );
}
