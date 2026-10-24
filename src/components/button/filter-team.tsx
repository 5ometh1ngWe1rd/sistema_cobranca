"use client";

import Button from "@/ui/button";

import { ButtonProps } from "@/ui/button";
import { useDictionary } from "@/hooks";
import { FilterIcon } from "@/ui/icon";

export default function FilterTeam({ variant, ...props }: ButtonProps) {
  const { dictionary } = useDictionary();

  return (
    <Button ref={props.ref} {...props} variant={variant ?? "primary"} aria-label="Filter">
      <FilterIcon />
      {dictionary.translate("filter")}
    </Button>
  );
}
