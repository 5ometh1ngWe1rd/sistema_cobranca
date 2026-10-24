import cn from "@/lib/tailwind/cn";
import React, { useContext } from "react";
import { InputProps } from "./types";
import { InputContext } from "./root";

export default function Input(props: InputProps) {
  const { inputProps, setIsFocused } = useContext(InputContext);

  //TODO: Colocar aqui handlers necessários para o context poder gerenciar o estilo do input
  return (
    <input
      id={inputProps.id ?? props.id}
      ref={inputProps.ref ?? props.ref}
      required={inputProps.required ?? props.required}
      onKeyDown={inputProps.onKeyDown ?? props.onKeyDown}
      name={inputProps.name ?? props.name}
      className={cn(["h-full w-full rounded-xs px-sm outline-none bg-transparent", inputProps.className ?? props.className])}
      placeholder={inputProps.placeholder ?? props.placeholder}
      aria-controls={inputProps["aria-controls"] ?? props["aria-controls"]}
      aria-autocomplete={inputProps["aria-autocomplete"] ?? props["aria-autocomplete"]}
      data-active-option={inputProps["data-active-option"] ?? props["data-active-option"]}
      aria-activedescendant={inputProps["aria-activedescendant"] ?? props["aria-activedescendant"]}
      aria-describedby={inputProps["aria-describedby"] ?? props["aria-describedby"]}
      value={inputProps.value ?? props.value}
      onChange={inputProps.onChange ?? props.onChange}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
    />
  );
}
