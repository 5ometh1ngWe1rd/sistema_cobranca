import cn from "@/lib/tailwind/cn";
import React from "react";

import { AvatarFallBackProps } from "./types";
import * as Avatar from "@radix-ui/react-avatar";

export default function Fallback({ className, ...props }: AvatarFallBackProps) {
  return (
    <Avatar.Fallback
      {...props}
      className={cn([
        "flex h-full w-full items-center justify-center bg-neutral-background text-sm leading-none text-foreground",
        className,
      ])}
    />
  );
}
