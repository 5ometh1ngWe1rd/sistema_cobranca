import { ChangeEvent, ReactNode, Ref } from "react";

export type InputProps = {
  required?: boolean;
  id?: string;
  className?: string;
  ref?: Ref<HTMLInputElement>;
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  placeholder?: string;
  name?: string;
  "aria-controls"?: string;
  "aria-autocomplete"?: "list" | "none" | "inline" | "both" | undefined;
  "aria-describedby"?: string;
  "data-invalid"?: boolean;
  "data-valid"?: boolean;
  "data-active-option"?: string;
  "aria-activedescendant"?: string;
  value?: string;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
};

export type IconSectionProps = { children?: ReactNode };

export type RootProps = { children?: ReactNode } & InputProps;
export type InputContextProps = { inputProps: InputProps, setIsFocused: (value: boolean) => void };
