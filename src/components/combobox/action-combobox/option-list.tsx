import ScrollArea from "@/ui/scroll-area/scroll-area";
import StringUtils from "@/lib/utils/strings.utils";

import React, { useState } from "react";

import * as Combobox from "@/ui/combobox";
import * as Types from "./types";

export default function OptionList(props: Types.ActionComboboxOptionListProps) {
  const [search, setSearch] = useState<undefined | string>(undefined);

  const optionsFiltered = !search
    ? props.children
    : React.Children.toArray(props.children).filter((option) => {
        const isValidOptionChild = React.isValidElement<Types.ActionComboboxOptionProps>(option);
        if (!isValidOptionChild) return false;

        const optionChildren = React.Children.toArray(option.props.children);
        return optionChildren.some((child) => {
          const isValidOptionChild = React.isValidElement<Types.ActionComboboxOptionNameProps>(child);
          if (!isValidOptionChild) return false;

          if (typeof child.props.children !== "string") return false;
          return StringUtils.isInclude(child.props.children, search, { insesitiveCase: true });
        });
      });

  return (
    <ScrollArea>
      <Combobox.Root onSearch={setSearch} placeholder={props.placeholder}>
        {optionsFiltered}
      </Combobox.Root>
    </ScrollArea>
  );
}
