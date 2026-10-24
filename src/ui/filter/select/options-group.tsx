import * as Select from "@/ui/select";

import React, { useCallback, useContext } from "react";

import { FilterSelectOptionsGroupProps } from "./types";
import { FilterSelectContext } from "./root";
import { FilterContext } from "../root";
import { useDictionary } from "@/hooks";

export default function OptionsGroup({ children, placeholder, ...props }: FilterSelectOptionsGroupProps) {
  const { searchParamKey, defaultValue } = useContext(FilterSelectContext);
  const { unsavedQueries, setUnsavedQuery } = useContext(FilterContext);
  const { dictionary } = useDictionary();
  
  const currentValue = unsavedQueries.find((query) => query.key === searchParamKey)?.value;

  const handleOnValueChange = useCallback(
    (value: string) => {
      if (value === defaultValue) return setUnsavedQuery(searchParamKey, null);
      setUnsavedQuery(searchParamKey, value);
    },
    [defaultValue, setUnsavedQuery, searchParamKey]
  );

  return (
    <Select.Root {...props} value={currentValue ?? defaultValue} onValueChange={handleOnValueChange}>
      <Select.Trigger placeholder={placeholder} />
      <Select.Menu>
        <Select.MenuGroup>
          <Select.Label>{dictionary.translate("options")}</Select.Label>
          {children}
        </Select.MenuGroup>
      </Select.Menu>
    </Select.Root>
  );
}
