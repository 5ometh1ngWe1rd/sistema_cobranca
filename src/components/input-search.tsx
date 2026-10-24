"use client";

import DebounceSearchInput from "@/ui/debounce-search-input";
import QUERY from "@/lib/constants/url-keys";
import useQuery from "@/hooks/use-query";
import cn from "@/lib/tailwind/cn";

import { usePathname } from "next/navigation";
import { useDictionary } from "@/hooks";
import { useCallback } from "react";

export default function SearchInput({ className, ...props }: { className?: string; placeholder?: string }) {
  const { setQueries, queries } = useQuery();

  const searchValue = queries.get(QUERY.KEY.SEARCH);

  const search = useCallback(
    (value: string) => {
      if (value === "") return setQueries([{ key: QUERY.KEY.SEARCH, value: null }]);
      return setQueries([{ key: QUERY.KEY.SEARCH, value }]);
    },
    [setQueries]
  );

  return (
    <DebounceSearchInput
      className={cn(["rounded-sm text-md font-normal", className])}
      onValueChange={search}
      defaultValue={searchValue ?? ""}
      {...props}
    />
  );
}

export function TeamCardSearchInput() {
  const pathname = usePathname();
  const { dictionary } = useDictionary();

  const placeholder = pathname.includes("users") ? dictionary.translate("findUser") : dictionary.translate("findGroup");
  return <SearchInput placeholder={placeholder} />;
}
