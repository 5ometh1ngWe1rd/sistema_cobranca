import cn from "@/lib/tailwind/cn";
import { DataTestId } from "@/types/data-test.types";
import { CardProps } from "./types";

export default function Root({ className, ...props }: CardProps) {
  return (
    <article
      {...props}
      data-test={DataTestId.CARD}
      className={cn(["flex flex-col overflow-hidden border border-neutral bg-background", className])}
    />
  );
}
