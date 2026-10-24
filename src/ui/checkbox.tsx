import cn from "@/lib/tailwind/cn";

import { colorByVariant, VariantColor } from "./types";
import { DataTestId } from "@/types/data-test.types";
import { CheckIcon } from "./icon";

import * as Checkbox from "@radix-ui/react-checkbox";

export type CheckboxProps = Checkbox.CheckboxProps & { variant?: VariantColor };

export default function CheckBox({ className, variant, children, ...props }: CheckboxProps) {
  return (
    <Checkbox.Root
      {...props}
      data-test={DataTestId.CHECKBOX}
      className={cn([
        "flex h-[1.375rem] w-[1.375rem] shrink-0 items-center justify-center overflow-hidden rounded-[0.25rem] border border-foreground bg-background",
        className,
      ])}
    >
      <Checkbox.Indicator
        className={cn(["item-center flex size-full justify-center", colorByVariant[variant ?? "primary"]])}
      >
        <CheckIcon width={20} height={20} />
      </Checkbox.Indicator>
      {children}
    </Checkbox.Root>
  );
}
