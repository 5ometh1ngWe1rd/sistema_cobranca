import cn from "@/lib/tailwind/cn";
import React from "react";

import { DataTestId } from "@/types/data-test.types";
import { TableBodyProps } from "./table.types";

export default function Body({ className, ...props }: TableBodyProps) {
  return <tbody {...props} data-test={DataTestId.TABLE_BODY} className={cn(["border-0", className])} />;
}
