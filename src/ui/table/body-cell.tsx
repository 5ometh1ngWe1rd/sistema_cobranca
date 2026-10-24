import cn from "@/lib/tailwind/cn";

import { TableBodyCell } from "./table.types";

export default function BodyCell({ className, ...props }: TableBodyCell) {
  return <td {...props} className={cn(["h-[5.063rem] border-b border-neutral", className])} />;
}
