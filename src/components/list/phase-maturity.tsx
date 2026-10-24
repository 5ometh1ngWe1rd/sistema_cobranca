import cn from "@/lib/tailwind/cn";
import * as List from "@/ui/list";
import React, { ReactNode } from "react";

export type ItemProps = {
  id: string;
  name: string;
  maturityLevel: number;
  position?: number;
};

export function Root(props: { children?: ReactNode }) {
  const childrenWithPosition = React.Children.toArray(props.children)
    .filter((child) => React.isValidElement<ItemProps>(child))
    .map((child, idx) => React.cloneElement(child, { ...child.props, position: idx + 1 }));

  return <List.Root className="min-h-[16rem] justify-around">{childrenWithPosition}</List.Root>;
}

export function Item(props: ItemProps) {
  const colorByMaturityLevel =
    props.maturityLevel <= 1
      ? "bg-danger-background border-danger-foreground text-danger-foreground"
      : props.maturityLevel <= 4
        ? "bg-warning-background border-warning-foreground text-warning-foreground"
        : "bg-success-background border-success-foreground text-success-foreground";

  return (
    <List.Item className="h-[max-content] gap-xxs !p-0" key={props.id} id={props.id}>
      <div className="flex items-center gap-xs">
        <span className="flex aspect-square h-[2rem] items-center justify-center rounded-full border border-foreground">
          {props.position}
        </span>
        <p className="text-nowrap tracking-tighter">{props.name}</p>
      </div>
      <div className="w-full outline-dashed outline-1 outline-neutral" />
      <span className={cn(["h-[2rem] rounded-full border px-5", colorByMaturityLevel])}>{props.maturityLevel}</span>
    </List.Item>
  );
}
