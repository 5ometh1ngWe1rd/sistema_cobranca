import cn from "@/lib/tailwind/cn";
import { CardHeaderProps } from "./types";
import { DataTestId } from "@/types/data-test.types";

export default function Header({ className, ...props }: CardHeaderProps) {
  return (
    <header
      {...props}
      data-test={DataTestId.CARD_HEADER}
      className={cn(["flex shrink-0 text-lg font-bold", className])}
    />
  );
}
