"use client";

import * as HoverCard from "@/ui/hover-card";
import { useDictionary } from "@/hooks";
import React from "react";
import { Role } from "@prisma/client";
import type { Translation } from "@/dictionary/translations/translation.types";

export default function HoverCardUserRoles(props: { children?: React.ReactNode; roles: Role[] }) {
  const { dictionary } = useDictionary();

  return (
    <HoverCard.Root>
      <HoverCard.Trigger>{props.children}</HoverCard.Trigger>
      <HoverCard.Portal>
        <HoverCard.Content>
          {props.roles.map((role, index) => (
            <div key={role}>
              <span className="text-sm">{index+1} - {dictionary.translate(role as unknown as keyof Translation)}</span>
            </div>
          ))}
          <HoverCard.Arrow />
        </HoverCard.Content>
      </HoverCard.Portal>
    </HoverCard.Root>
  );
}
