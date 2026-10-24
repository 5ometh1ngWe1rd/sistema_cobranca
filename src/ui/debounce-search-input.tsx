import React, { useEffect, useState } from "react";

import { SearchIcon } from "./icon";

import * as Input from "@/ui/input";

const DEBOUNCE_INPUT_DELAY = 700;

export type DebounceSearchInputProps = React.HTMLAttributes<HTMLDivElement> & {
  onValueChange: (value: string) => void;
  placeholder?: string;
  value?: string;
};

export default function DebounceSearchInput({
  onValueChange,
  value,
  defaultValue,
  placeholder,
  ...props
}: DebounceSearchInputProps) {
  const [internalValue, setInternalValue] = useState<string>(String(defaultValue) ?? "");

  useEffect(() => {
    if (!onValueChange) return;

    const timeoutId = setTimeout(() => onValueChange(internalValue), DEBOUNCE_INPUT_DELAY);
    return () => clearTimeout(timeoutId);
  }, [internalValue, onValueChange]);

  return (
    <Input.Root className={props.className}>
      <Input.Input
        value={value ?? internalValue}
        className="h-full w-full rounded-s-sm ps-sm"
        placeholder={placeholder}
        onChange={(e) => setInternalValue(e.target.value)}
      />
      <Input.IconSection>
        <SearchIcon />
      </Input.IconSection>
    </Input.Root>
  );
}
