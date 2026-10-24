import { ReactNode } from "react";

export type ComboboxRootProps = {
  placeholder?: string;
  onSearch?: (searchValue?: string) => void;
  onChangeOptionActived?: (optionId?: string) => void;
  "aria-label"?: string;
  children?: ReactNode;
  globalKeyboardNavigation?: boolean;
};

export type ComboboxOptionProps = { id: string; ringColor?: string; children?: ReactNode; className?: string };
export type ComboboxContextProps = { activedOptionId?: string; setActivedOptionId: (id?: string) => void };
