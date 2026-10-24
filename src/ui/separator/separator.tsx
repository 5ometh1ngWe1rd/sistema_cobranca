import cn from "@/lib/tailwind/cn";
import { Separator as RadixSeparator } from "radix-ui";
export type SeparatorProps = RadixSeparator.SeparatorProps;

export default function Separator({ className, ...props }: SeparatorProps) {
  const sizeByOrientation = {
    horizontal: "h-[1px] w-full",
    vertical: "h-full w-[1px]",
  };

  return (
    <RadixSeparator.Root
      {...props}
      className={cn(["bg-neutral-background", sizeByOrientation[props.orientation ?? "horizontal"], className])}
    />
  );
}
