import * as RadixSelect from "@radix-ui/react-select";
import { ReactNode } from "react";

export type SelectRootProps = RadixSelect.SelectProps & {};
export type SelectTriggerProps = RadixSelect.SelectTriggerProps & { placeholder?: string };
export type SelectMenuProps = RadixSelect.SelectViewportProps & {};
export type SelectMenuGroupProps = RadixSelect.SelectGroupProps & {};
export type SelectItemProps = RadixSelect.SelectItemProps & { ref?: React.RefObject<HTMLDivElement> };
