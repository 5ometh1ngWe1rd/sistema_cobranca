import { DataTestId } from "@/types/data-test.types";
import { CardFooterProps } from "./types";
import cn from "@/lib/tailwind/cn";

export default function Footer({ className, ...props }: CardFooterProps) {
  return (
    <footer
      {...props}
      data-test={DataTestId.CARD_FOOTER}
      className={cn(["flex shrink-0 flex-col overflow-hidden", className])}
    />
  );
}
