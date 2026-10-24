"use client";

import ScrollArea from "@/ui/scroll-area/scroll-area";

import { DescriptiveComboboxOptionListProps } from "./types";
import { DescriptiveComboboxContext } from "./provider";
import { useContext } from "react";

import * as Combobox from "@/ui/combobox";

export default function OptionList(props: DescriptiveComboboxOptionListProps) {
  const { setActivedOptionId, search } = useContext(DescriptiveComboboxContext);

  return (
    <ScrollArea className="pe-md">
      <Combobox.Root
        globalKeyboardNavigation
        onChangeOptionActived={setActivedOptionId}
        onSearch={search}
        placeholder={props.placeholder}
      >
        {props.children}
      </Combobox.Root>
    </ScrollArea>
  );
}
