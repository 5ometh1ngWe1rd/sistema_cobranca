import cn from "@/lib/tailwind/cn";
import { ProgressBarIndicatorProps, ProgressBarProps } from "./progress.types";
import React from "react";

export default function ProgressBar(props: ProgressBarProps) {
  const indicators = React.Children.toArray(props.children).filter((child) =>
    React.isValidElement<ProgressBarIndicatorProps>(child)
  );
  const value = indicators.reduce((acc, indicator) => (acc += indicator.props.value), 0);

  return (
    <div
      aria-valuetext={value.toString()}
      aria-valuenow={value}
      aria-valuemax={100}
      aria-valuemin={0}
      role="progressbar"
      className={cn(["border-primary rounded-xs flex h-[46px] w-full overflow-hidden border", props.className])}
    >
      {indicators}
    </div>
  );
}
