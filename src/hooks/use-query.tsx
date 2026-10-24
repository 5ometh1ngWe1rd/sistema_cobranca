"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo } from "react";

export type Query = { key: string; value: string | null };

export default function useQuery() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const queries = useMemo(() => {
    return new URLSearchParams(searchParams.toString());
  }, [searchParams]);

  const setQueries = useCallback(
    (newQueries: Query[]) => {
      const currentQueries = new URLSearchParams(queries);
      for (const { key, value } of newQueries) {
        if (value === null) currentQueries.delete(key);
        else currentQueries.set(key, value);
      }

      router.push(pathname + "?" + currentQueries.toString());
    },
    [queries, pathname, router]
  );

  return { setQueries, queries };
}
