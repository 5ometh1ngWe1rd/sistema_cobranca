import React from "react";

import { FieldsetLabelProps, FieldsetRootProps } from "@/ui/fieldset/fieldset.types";
import { SelectItemProps, SelectRootProps } from "@/ui/select/select.types";

export type FilterSelectContextProps = { searchParamKey: string; defaultValue?: string };

export type FilterSelectRootProps = FieldsetRootProps & { searchParamKey: string };

export type FilterSelectLabelProps = FieldsetLabelProps & {};

export type FilterSelectOptionsGroupProps = Omit<SelectRootProps, "children"> & {
  children: React.ReactNode;
  placeholder?: string;
};

export type FilterSelectOptionProps = SelectItemProps & {};

export type FilterSelectDefaultOptionProps = Omit<SelectItemProps, "value"> & {};
