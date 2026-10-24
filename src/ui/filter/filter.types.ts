import { DialogContentProps, DialogRootProps, DialogTriggerProps } from "../dialog/dialog.types";

export type FilterContextProps = {
  unsavedQueries: FilterQuery[];
  initUnsavedQueries: (filterQueries: FilterQuery[]) => void;
  setUnsavedQuery: (key: string, value: string | null) => void;
  resetQueries: () => void;
  confirmQueries: () => void;
};
export type FilterQuery = { key: string; value: string | null };

export type FilterItemProps = { queryKey: string; defaultValue: string | null };
export type FilterRootProps = DialogRootProps & { className?: string };
export type FilterContentProps = DialogContentProps & { description?: string };
export type FilterTriggerProps = DialogTriggerProps & {};
