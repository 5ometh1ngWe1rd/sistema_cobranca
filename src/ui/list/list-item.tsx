import cn from "@/lib/tailwind/cn";
import { ListItemFullSectionProps, ListItemProps } from "./types";

export default function Item({ className, children, ...listItemProps }: ListItemProps) {
  return (
    <li
      {...listItemProps}
      className={cn(["flex items-center gap-xs rounded-sm bg-background p-sm", className])}
    >
      {children}
    </li>
  );
}

export function ItemFullSection(props: ListItemFullSectionProps) {
  return <div className={cn(["flex w-full", props.className])}>{props.children}</div>;
}
