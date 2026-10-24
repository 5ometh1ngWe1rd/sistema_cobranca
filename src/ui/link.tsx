import NextLink from "next/link";

import cn from "@/lib/tailwind/cn";

export default function Link({ className, ...props }: React.ComponentProps<typeof NextLink>) {
  return <NextLink {...props} className={cn(["px-xs underline", className])} />;
}
