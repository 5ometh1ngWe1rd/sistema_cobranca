import * as Popover from "@radix-ui/react-popover";
import { DataTestId } from "@/types/data-test.types";
import { PopoverContentProps } from "./types";
import cn from "@/lib/tailwind/cn";

export default function Content({ className, children, ...props }: PopoverContentProps) {
  return (
    <Popover.Portal>
      <Popover.Content
        {...props}
        data-test={DataTestId.POPOVER}
        className={cn(["w-40 flex-col gap-y-xs rounded-sm border shadow focus:outline-none", className])}
      >
        {children}
        <Popover.Arrow className="fill-black/60" />
      </Popover.Content>
    </Popover.Portal>
  );
}
