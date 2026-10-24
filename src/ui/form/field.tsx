import cn from "@/lib/tailwind/cn";
import { Form } from "radix-ui";
import { FormFieldProps } from "./types";
import React, { useCallback, useContext, useRef } from "react";
import { FormContext } from "./root";

export default function Field({ className, name,...props }: FormFieldProps) {
  const { clearFieldError: clearErrors, fieldError: fieldsErrors } = useContext(FormContext);
  const fieldRef = useRef<HTMLDivElement>(null);

  const isInvalid = fieldsErrors[name ?? ""] ?? false;

  const handleOnChange = useCallback(() => clearErrors(name), [clearErrors, name]);

  return (
    <Form.Field
      ref={fieldRef}
      name={name}
      data-name={name}
      onChange={handleOnChange}
      className={cn([
        "flex flex-col gap-xxs",
        isInvalid && "[&>[role='input']]:ring-2 [&>[role='input']]:ring-inset [&>[role='input']]:ring-danger/50",
        className,
      ])}
      {...props}
    />
  );
}
