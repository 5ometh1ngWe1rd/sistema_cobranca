import IconButton from "@/ui/icon-button/icon-button";

import { MessageCircleIcon } from "@/ui/icon";
import cn from "@/lib/tailwind/cn";

export function Chat({ className }: { className?: string }) {
  return (
    <IconButton
      variant="ghost"
      aria-label="Chat"
      className={cn([
        "flex aspect-square h-[3.125rem] items-center justify-center rounded-full border border-light bg-background",
        className,
      ])}
    >
      <MessageCircleIcon />
    </IconButton>
  );
}
