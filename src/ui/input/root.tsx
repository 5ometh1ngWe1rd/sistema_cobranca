"use client";

import { createContext, useState } from "react";
import { InputContextProps, RootProps } from "./types";
import cn from "@/lib/tailwind/cn";

export const InputContext = createContext<InputContextProps>({
  inputProps: {},
  setIsFocused: () => {},
});

export default function Root({ children, className, ...inputProps }: RootProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <InputContext.Provider value={{ inputProps, setIsFocused }}>
      <div
        role="input"
        className={cn([
          "flex h-[2.938rem] w-full rounded-xs border bg-background p-[1px] border-neutral",
          isFocused && "ring-2 ring-inset ring-primary/50",
          className,
        ])}
      >
        {children}
      </div>
    </InputContext.Provider>
  );
}
