import cn from "@/lib/tailwind/cn";
import * as RadixSelect from "@radix-ui/react-select";
import { SelectTriggerProps } from "./select.types";
import { ChevronUpDownIcon } from "../icon";
import { DataTestId } from "@/types/data-test.types";

export default function Trigger({ children, placeholder, className, ...props }: SelectTriggerProps) {
  return (
    <RadixSelect.Trigger
      {...props}
      data-test={DataTestId.SELECT_TRIGGER}
      className={cn([
        "flex h-[3.438rem] w-full items-center justify-between rounded-xs border border-neutral px-3 outline-none ring-inset ring-primary/40 transition-colors hover:bg-neutral-background focus:ring-2",
        className,
      ])}
    >
      {children ?? (
        <>
          <RadixSelect.Value placeholder={placeholder} />
          <RadixSelect.Icon className="flex h-full items-center justify-end">
            <ChevronUpDownIcon />
          </RadixSelect.Icon>
        </>
      )}
    </RadixSelect.Trigger>
  );
}
