import cn from "@/lib/tailwind/cn";

import { TableHeaderCell } from "./table.types";

export default function HeaderCell({ className, ...props }: TableHeaderCell) {
  return <th {...props} className={cn(["font-normal", className])} />;
}
