import { ComboboxOptionProps } from "@/ui/combobox/types";
import { Priority } from "@prisma/client";
import { ActionState } from "@/types/commom.types";
import { ReactNode } from "react";

export type DescriptiveComboboxContextProps = {
  activedOption: DescriptiveComboboxOptionProps | undefined;
  setActivedOptionId: (id?: string) => void;
  search: (searchValue?: string) => void;
};
export type OptionContextProps = {
  optionId: string;
  name?: string;
  description?: string;
};

export type DescriptiveComboboxProviderProps = {
  children?: ReactNode;
  defaultActivedOptionId?: string;
};

export type DescriptiveComboboxOptionListProps = { children?: ReactNode; placeholder?: string };

export type DescriptiveComboboxOptionProps = Pick<ComboboxOptionProps, "id" | "children"> & {
  completed?: boolean;
  updatedAt?: Date;
  description?: string;
  taskName?: string;
  userName?: string;
  evidences?: { id: string; uploadedAt: Date }[];
  maturityRelevance: number;
};
export type OptionLinkProps = { href: string };
export type OptionPriorityProps = {
  type?: "action" | "subAction" | "task" | "productionOrder";
  priority?: Priority | null;
  children?: ReactNode;
};
export type TextOptionProgressProps = { done: number; total: number };
export type CheckOptionProgressProps = {
  checked?: boolean;
  onChangeCheckedAction?: (prevState: ActionState, formData: FormData) => Promise<ActionState>;
};

export type DescriptiveComboboxDetailsCardProps = { children?: ReactNode };
export type DescriptiveComboboxMaturityProgressBar = { children?: ReactNode };

export const priorityColor: Record<Priority, string> = {
  HIGH: "text-danger",
  LOW: "text-success",
  MEDIUM: "text-warning",
  NO_PRIORITY: "text-foreground/60",
};
