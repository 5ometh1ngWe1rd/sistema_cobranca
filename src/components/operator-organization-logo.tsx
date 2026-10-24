"use client";

import SimpleAvatar from "@/components/avatar/simple-avatar";
import IconButton from "@/ui/icon-button/icon-button";

export function OperatorOrganizationLogo({
  name,
  imageUrl,
}: {
  name: string;
  imageUrl?: string | null;
}) {
  return (
    <IconButton
      variant="ghost"
      aria-label={name}
      className="flex min-w-0 items-center gap-2 bg-background px-2 text-base font-bold sm:px-3"
    >
      <SimpleAvatar alt={name} src={imageUrl} fallback={name} />
      <span className="max-w-[12rem] truncate">{name}</span>
    </IconButton>
  );
}
