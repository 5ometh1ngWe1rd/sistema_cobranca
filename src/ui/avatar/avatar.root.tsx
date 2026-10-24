import cn from "@/lib/tailwind/cn";
import React from "react";

import { UserAvatarRootProps } from "./types";
import * as Avatar from "@radix-ui/react-avatar";

export default function Root({ className, ...props }: UserAvatarRootProps) {
  return (
    <Avatar.Root
      {...props}
      className={cn([
        "inline-flex h-[3.125rem] w-[3.125rem] select-none items-center justify-center overflow-hidden rounded-full bg-neutral-background/30 align-middle",
        className,
      ])}
    />
  );
}
