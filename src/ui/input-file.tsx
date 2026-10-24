import cn from "@/lib/tailwind/cn";

import {
  classBySize,
  colorByVariant,
  disabledColorByVariant,
  interactiveColorByVariant,
  Size,
  VariantColor,
} from "./types";
import { useId } from "react";

export default function InputFile({
  name,
  multiple,
  accept,
  className,
  variant,
  ...props
}: React.ComponentProps<"label"> & {
  disabled?: boolean;
  variant?: VariantColor;
  size?: Size;
  name?: string;
  multiple?: boolean;
  accept?: string;
}) {
  const inputId = useId();

  return (
    <>
      <label
        {...props}
        className={cn([
          "flex w-[max-content] cursor-pointer items-center gap-xxs rounded-xxs border outline-none transition-colors focus:ring-2",
          colorByVariant[variant ?? "primary"],
          interactiveColorByVariant[variant ?? "primary"],
          props.disabled && disabledColorByVariant[variant ?? "primary"],
          classBySize[props.size ?? "md"],
          className,
        ])}
        htmlFor={inputId}
      >
        {props.children}
      </label>
      <input className="hidden" type="file" id={inputId} name={name} multiple={multiple} accept={accept} />
    </>
  );
}
