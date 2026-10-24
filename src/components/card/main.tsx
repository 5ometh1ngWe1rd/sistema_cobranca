import ScrollArea from "@/ui/scroll-area/scroll-area";
import cn from "@/lib/tailwind/cn";

import { ReactNode } from "react";

import * as Card from "@/ui/card";

export function Root(props: { children?: ReactNode; className?: string }) {
  return (
    <Card.Root className={cn(["brounded-lg size-full gap-md py-lg", props.className])}>{props.children}</Card.Root>
  );
}

export function Header(props: { children?: ReactNode; between?: boolean }) {
  return (
    <Card.Header className={cn(["gap-xs px-lg", props.between && "justify-between"])}>{props.children}</Card.Header>
  );
}

export function Body(props: { children?: ReactNode }) {
  return <Card.Body className="px-lg">{props.children}</Card.Body>;
}

export function SecondaryShadowBody(props: { children?: ReactNode; col?: boolean }) {
  return (
    <Card.Body className="px-lg">
      <div
        className={cn(["flex size-full rounded-md bg-neutral-background p-sm shadow-inner", props.col && "flex-col"])}
      >
        {props.children}
      </div>
    </Card.Body>
  );
}

export function HorizontalScrollBody(props: { children?: ReactNode }) {
  return (
    <Card.Body>
      <ScrollArea>
        <div className="flex gap-md px-lg">{props.children}</div>
      </ScrollArea>
    </Card.Body>
  );
}

export function VerticalScrollBody(props: { children?: ReactNode }) {
  return (
    <Card.Body>
      <ScrollArea className="gap-md px-lg">{props.children}</ScrollArea>
    </Card.Body>
  );
}

export function Footer(props: { children?: ReactNode }) {
  return <Card.Footer className="gap-xs px-lg">{props.children}</Card.Footer>;
}
