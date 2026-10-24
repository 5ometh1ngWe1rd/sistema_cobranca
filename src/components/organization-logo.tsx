"use client";

import SimpleAvatar from "@/components/avatar/simple-avatar";
import IconButton from "@/ui/icon-button/icon-button";
import cn from "@/lib/tailwind/cn";

import * as Popover from "@/components/popover";

export function OrganizationLogo({
  name,
  imageUrl,
  className,
  popoverSide,
}: {
  name: string;
  imageUrl?: string | null;
  className?: string;
  popoverSide?: "left" | "right";
}) {
  return (
    <Popover.OrganizationPopInfo name={name} imageUrl={imageUrl} side={popoverSide}>
      <IconButton
        variant="ghost"
        aria-label={name}
        className={cn([
          "flex min-w-0 items-center gap-2 bg-background px-2 text-base font-bold sm:px-3",
          className,
        ])}
      >
        <SimpleAvatar alt={name} src={imageUrl} fallback={name} />
        <span className="max-w-[12rem] truncate">{name}</span>
      </IconButton>
    </Popover.OrganizationPopInfo>
  );
}
