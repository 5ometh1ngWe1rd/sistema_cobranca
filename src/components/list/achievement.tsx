"use client";

import React, { ReactNode } from "react";

import { useDictionary } from "@/hooks";
import { LockIcon } from "@/ui/icon";

import * as List from "@/ui/list";
import * as Avatar from "@/ui/avatar";

export type ItemProps = {
  id: string;
  name: string;
  description: string;
  locked: boolean;
  tip: string;
  imageSrc: string | null;
};

export function Root(props: { children?: ReactNode }) {
  return <List.Root className="gap-y-xs">{props.children}</List.Root>;
}

export function Item(props: ItemProps) {
  const { dictionary } = useDictionary();

  return (
    <List.Item key={props.id} className="flex h-[6.25rem] gap-0 !p-0">
      <Avatar.Root className="flex aspect-square h-full !w-auto shrink-0 bg-transparent">
        <Avatar.Image
          alt={dictionary.translate("achievement")}
          src={props.imageSrc ?? undefined}
          className="size-full"
        />
        <Avatar.Fallback className="flex size-full bg-transparent !p-[1.3rem]">
          <div className="flex size-full items-center justify-center rounded-sm bg-foreground/80">
            <LockIcon width={34} height={34} className="text-light-foreground" />
          </div>
        </Avatar.Fallback>
      </Avatar.Root>
      <div className="flex size-full flex-col py-[0.625rem] pe-[0.625rem]">
        <h4 className="font-bold">{props.name}</h4>
        <p className="text-sm">{props.locked ? `Dica: ${props.tip}` : props.description}</p>
      </div>
    </List.Item>
  );
}
