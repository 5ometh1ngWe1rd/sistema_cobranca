"use client";

import cn from "@/lib/tailwind/cn";
import Button from "@/ui/button";

import { FilterTriggerProps } from "./filter.types";
import { useDictionary } from "@/hooks";
import { FilterContext } from "./root";
import { FilterIcon } from "@/ui/icon";
import { useContext } from "react";

import * as Dialog from "@/ui/dialog";
import * as Badge from "@/ui/badge";

export default function Trigger(props: FilterTriggerProps) {
  const { unsavedQueries } = useContext(FilterContext);
  const { dictionary } = useDictionary();

  const values = unsavedQueries.map(({ value }) => value);
  const notNullValues = values.filter((value) => value !== null);

  return (
    <Dialog.Trigger asChild>
      {props.children ?? (
        <Button className={cn(["relative", props.className])}>
          <Badge.Numeric value={notNullValues.length} />
          <FilterIcon />
          {dictionary.translate("filter")}
        </Button>
      )}
    </Dialog.Trigger>
  );
}
