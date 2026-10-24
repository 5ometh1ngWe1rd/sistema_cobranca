"use client";

import * as Next from "next/link";
import { usePathname } from "next/navigation";
import { useMemo } from "react";
import { LinkProps } from "./nav.types";
import cn from "@/lib/tailwind/cn";

export default function Link({ href, ...props }: LinkProps) {
  const pathname = usePathname();

  const defaultClassNameColor = "bg-background hover:bg-primary hover:text-light-foreground border-neutral";
  const activeClassNameColor = "bg-primary text-light-foreground border-primary";

  const PARAMS_SYMBOL = "[";
  const VARIANT_SYMBOL = "{";

  const isActived = useMemo(() => {
    const segmentsOfLinkPath = href.split("/");
    const segmentsWithoutSymbolsOfLinkPath = segmentsOfLinkPath.filter(
      (segment) => !segment.includes(PARAMS_SYMBOL) && !segment.includes(VARIANT_SYMBOL)
    );

    const symbolsIndexsOfLinkPath = segmentsOfLinkPath
      .map((segment, i) => (segment.includes(PARAMS_SYMBOL) || segment.includes(VARIANT_SYMBOL) ? i : -1))
      .filter((idx) => idx !== -1);

    const pathnameSegments = pathname.split("/");
    const pathnameSegmentsWithoutSymbols = pathnameSegments.filter((_, idx) => !symbolsIndexsOfLinkPath.includes(idx));

    return !segmentsWithoutSymbolsOfLinkPath.some((segment, idx) => segment !== pathnameSegmentsWithoutSymbols[idx]);
  }, [href, pathname]);

  const pathWithoutSymbols = useMemo(() => {
    return href.replace(/\[|\]|\{|\}/g, "");
  }, [href]);

  return (
    <li>
      <Next.default
        href={pathWithoutSymbols}
        className={cn([
          "flex h-[3.125rem] items-center rounded-full border px-md outline-none ring-primary/20 transition-colors focus:ring-2",
          props.className,
          defaultClassNameColor,
          isActived && activeClassNameColor,
        ])}
      >
        {props.children}
      </Next.default>
    </li>
  );
}
