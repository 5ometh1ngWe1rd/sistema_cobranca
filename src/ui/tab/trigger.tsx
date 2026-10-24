"use client";

import React, { useCallback } from "react";
import cn from "@/lib/tailwind/cn";

import { useRouter, usePathname } from "next/navigation";
import { DataTestId } from "@/types/data-test.types";
import { TabTriggerProps } from "./tabs.types";

import * as Tabs from "@radix-ui/react-tabs";

export default function Trigger({ to, className, onClick, ...props }: TabTriggerProps) {
  const pathname = usePathname();
  const router = useRouter();

  const isActive = pathname === to;

  const handleOnClick = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      if (onClick) onClick(e);
      if (e.isDefaultPrevented()) return;

      if (to) router.push(to);
    },
    [to, router, onClick]
  );

  return (
    <Tabs.Trigger
      {...props}
      data-test={DataTestId.TAB_TRIGGER}
      className={cn([
        "flex h-full items-center rounded-[.7rem] px-[1.563rem] transition-colors duration-300",
        isActive
          ? "bg-background text-foreground"
          : "bg-transparent text-neutral-foreground hover:bg-secondary-background/30",
        className,
      ])}
      value={props.value}
      onClick={handleOnClick}
    />
  );
}
