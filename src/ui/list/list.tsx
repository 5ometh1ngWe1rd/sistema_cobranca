import cn from "@/lib/tailwind/cn";
import { ListProps } from "./types";

export default function Root({ children, className, ...listProps }: ListProps) {
  return (
    <ul {...listProps} className={cn(["flex flex-col", className])}>
      {children}
    </ul>
  );
}
