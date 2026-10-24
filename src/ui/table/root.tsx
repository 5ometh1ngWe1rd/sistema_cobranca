import cn from "@/lib/tailwind/cn";
import React from "react";

import { DataTestId } from "@/types/data-test.types";
import { TableRootProps } from "./table.types";

export default function Root({ className, ...props }: TableRootProps) {
  return (
    <table
      {...props}
      data-test={DataTestId.TABLE}
      className={cn([className, "divide-secondary-200 w-full table-auto"])}
    />
  );
}
