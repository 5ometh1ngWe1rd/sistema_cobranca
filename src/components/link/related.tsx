"use client";

import Link from "next/link";

import { useDictionary } from "@/hooks";
import { ArrowUpRightIcon } from "@/ui/icon";

export function Related(props: { href: string; children?: React.ReactNode;}) {
  const { dictionary } = useDictionary();

  return (
    <Link
      aria-label={dictionary.translate("related")}
      href={props.href}
      className="ms-32 flex aspect-square h-[2.813rem] items-center justify-center rounded-full border"
    >
      {props.children ? props.children : <ArrowUpRightIcon width={30} height={30} />}
    </Link>
  );
}
