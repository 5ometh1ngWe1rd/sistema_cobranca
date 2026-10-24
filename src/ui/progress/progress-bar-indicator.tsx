import cn from "@/lib/tailwind/cn";
import { ProgressBarIndicatorProps } from "./progress.types";

export default function ProgressBarIndicator(props: ProgressBarIndicatorProps) {
  return (
    <div
      data-state={"loading"}
      data-value={props.value}
      className={cn([`bg-primary text-light-foreground relative h-full transition-[width]`, props.className])}
      style={{ width: `${props.value}%` }}
    >
      <p className={cn(["absolute end-1 top-0 hidden", props.visibleValue && "flex h-full items-center"])}>
        {props.value}%
      </p>
    </div>
  );
}
