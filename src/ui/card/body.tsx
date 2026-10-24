import cn from "@/lib/tailwind/cn";
import { CardBodyProps } from "./types";
import { DataTestId } from "@/types/data-test.types";

export default function Body({ className, ...props }: CardBodyProps) {
  return (
    <div
      {...props}
      data-test={DataTestId.CARD_BODY}
      className={cn(["flex size-full flex-col overflow-hidden text-md", className])}
    />
  );
}
