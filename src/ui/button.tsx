import cn from "@/lib/tailwind/cn";
import React from "react";

import {
  colorByVariant,
  disabledColorByVariant,
  interactiveColorByVariant,
  VariantColor,
  classBySize,
  Size,
} from "./types";
import { DataTestId } from "@/types/data-test.types";

import * as Icon from "@/ui/icon";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  ref?: React.Ref<HTMLButtonElement>;
  variant?: VariantColor;
  size?: Size;
  animate?: boolean;
};

export default function Button({ variant, className, animate, children, ...props }: ButtonProps) {
  return (
    <button
      {...props}
      data-test={DataTestId.BUTTON}
      className={cn([
        `flex w-[max-content] items-center justify-center gap-xxs rounded-xxs border outline-none transition-colors focus:ring-2`,
        colorByVariant[variant ?? "primary"],
        interactiveColorByVariant[variant ?? "primary"],
        props.disabled && disabledColorByVariant[variant ?? "primary"],
        classBySize[props.size ?? "md"],
        className,
      ])}
    >
      <Icon.LoaderCircleIcon className={cn([!animate && "hidden", "animate-spin"])} />
      {children}
    </button>
  );
}
