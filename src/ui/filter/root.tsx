"use client";

import useQuery from "@/hooks/use-query";

import { FilterContextProps, FilterQuery, FilterRootProps } from "./filter.types";
import { createContext, useCallback, useState } from "react";

import * as Dialog from "@/ui/dialog";

export const FilterContext = createContext<FilterContextProps>({
  unsavedQueries: [],
  initUnsavedQueries: () => {},
  setUnsavedQuery: () => {},
  resetQueries: () => {},
  confirmQueries: () => {},
});

export default function Root(props: FilterRootProps) {
  const { setQueries } = useQuery();
  const [unsavedQueries, setUnsavedQueries] = useState<FilterQuery[]>([]);

  const confirmQueries = useCallback(() => {
    setQueries(unsavedQueries);
  }, [unsavedQueries, setQueries]);

  const resetQueries = useCallback(() => {
    setUnsavedQueries((prev) => prev.map(({ key }) => ({ key, value: null })));
    setQueries(unsavedQueries.map(({ key }) => ({ key, value: null })));
  }, [unsavedQueries, setQueries]);

  const setUnsavedQuery = useCallback(
    (key: string, value: string | null) => {
      if (unsavedQueries.some((query) => query.key === key))
        setUnsavedQueries((prev) => prev.map((query) => (query.key === key ? { ...query, value } : query)));
      else setUnsavedQueries((prev) => [...prev, { key, value }]);
    },
    [unsavedQueries]
  );

  const initUnsavedQueries = useCallback((filterQueries: FilterQuery[]) => {
    setUnsavedQueries(filterQueries);
  }, []);

  return (
    <FilterContext.Provider
      value={{
        unsavedQueries,
        resetQueries,
        setUnsavedQuery,
        confirmQueries,
        initUnsavedQueries,
      }}
    >
      <Dialog.Root {...props} />
    </FilterContext.Provider>
  );
}
