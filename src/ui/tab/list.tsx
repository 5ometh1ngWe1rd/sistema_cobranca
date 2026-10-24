import cn from "@/lib/tailwind/cn";
import React from "react";

import { DataTestId } from "@/types/data-test.types";
import { TabListProps } from "./tabs.types";

import * as Tabs from "@radix-ui/react-tabs";

export default function List(props: TabListProps) {
  return (
    <Tabs.List data-test={DataTestId.TAB_LIST} className={cn(["flex w-[max-content]", props.className])}>
      {props.children}
    </Tabs.List>
  );
}
