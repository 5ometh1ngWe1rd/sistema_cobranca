import cn from "@/lib/tailwind/cn";
import React from "react";

import { DataTestId } from "@/types/data-test.types";
import { TableHeadProps } from "./table.types";

export default function Head({ className, ...props }: TableHeadProps) {
  return (
    <thead
      {...props}
      data-test={DataTestId.TABLE_HEAD}
      className={cn([
        "h-[2.563rem] [&>tr>th:first-child]:rounded-l-xxs [&>tr>th:last-child]:rounded-e-xxs [&>tr>th]:bg-neutral-background",
        className,
      ])}
    />
  );
}
