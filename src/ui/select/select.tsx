import * as RadixSelect from "@radix-ui/react-select";
import React from "react";
import { SelectRootProps } from "./select.types";

export default function Root({ children, ...props }: SelectRootProps) {
  return <RadixSelect.Root {...props}>{children}</RadixSelect.Root>;
}
