import React from "react";

import { Translation } from "@/dictionary/translations/translation.types";
import { ActionState } from "@/types/commom.types";
import { FieldError } from "@/lib/validation/schema-validator";
import { ButtonProps } from "../button";
import { Form } from "radix-ui";

export type FormRootProps<T> = Omit<Form.FormProps, "onClearServerErrors" | "children" | "onError"> & {
  actionState?: ActionState;
  onError?: (error?: keyof Translation | FieldError) => void;
  initialValues: T;
  children: (props: { values: T; setValues: React.Dispatch<React.SetStateAction<T>> }) => React.ReactNode;
  onSuccess?: () => void;
  onUnchanged?: () => void;
};
export type FormFieldProps = Form.FormFieldProps;
export type FormLabelProps = Form.FormLabelProps & { required?: boolean };
export type FormMessageProps = Form.FormMessageProps;
export type FormControlProps = Form.FormControlProps;

export type FormSubmitProps = ButtonProps & {};
export type FormResetProps = Omit<ButtonProps, "type">;
export type FormStatusProps = { onPendingChange: (pending: boolean) => void };

export type FormContextProps = {
  fieldError: FieldError;
  clearFieldError: (name?: string) => void;
};
