import React, { createContext, useCallback, useState } from "react";
import {
  DescriptiveComboboxOptionProps,
  DescriptiveComboboxContextProps,
  DescriptiveComboboxOptionListProps,
  DescriptiveComboboxProviderProps,
} from "./types";
import useQuery from "@/hooks/use-query";
import QUERY from "@/lib/constants/url-keys";

export const DescriptiveComboboxContext = createContext<DescriptiveComboboxContextProps>({
  activedOption: undefined,
  setActivedOptionId: () => {},
  search: () => {},
});

export function Provider(props: DescriptiveComboboxProviderProps) {
  const { setQueries } = useQuery();

  const [activedOptionId, setActivedOptionId] = useState<string | undefined>(props.defaultActivedOptionId);

  const options = React.Children.toArray(props.children).flatMap((optionList) => {
    if (!React.isValidElement<DescriptiveComboboxOptionListProps>(optionList)) return [];

    return React.Children.toArray(optionList.props.children).filter((option) =>
      React.isValidElement<DescriptiveComboboxOptionProps>(option)
    );
  });

  const search = useCallback(
    (value?: string) => {
      setQueries([{ key: QUERY.KEY.SEARCH, value: value ?? null }]);
    },
    [setQueries]
  );
  const activedOption = options.find((option) => option.props.id === activedOptionId)?.props;

  return (
    <DescriptiveComboboxContext.Provider value={{ setActivedOptionId, search, activedOption }}>
      {props.children}
    </DescriptiveComboboxContext.Provider>
  );
}
