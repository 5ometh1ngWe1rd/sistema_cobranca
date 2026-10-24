import * as RadixSelect from "@radix-ui/react-select";
import React from "react";
import { SelectMenuGroupProps } from "./select.types";
import cn from "@/lib/tailwind/cn";

export default function MenuGroup({ className, ...props }: SelectMenuGroupProps) {
  return <RadixSelect.Group {...props} className={cn(["px-[0.4rem] py-[0.8rem]", className])} />;
}
