import React, { useId } from "react";

import { FilterSelectContextProps, FilterSelectRootProps } from "./types";

import * as Fieldset from "@/ui/fieldset";

export const FilterSelectContext = React.createContext<FilterSelectContextProps>({ searchParamKey: null! });

export default function Root({ searchParamKey, ...props }: FilterSelectRootProps) {
  const defaultValue = useId();

  return (
    <FilterSelectContext.Provider value={{ searchParamKey, defaultValue }}>
      <Fieldset.Root {...props} />
    </FilterSelectContext.Provider>
  );
}
