import Button from "../button";
import React from "react";

import { FormSubmitProps } from "./types";
import { useFormStatus } from "react-dom";
import { Form } from "radix-ui";

export default function Submit({ children, disabled, ...props }: FormSubmitProps) {
  const { pending } = useFormStatus();

  return (
    <Form.Submit asChild>
      <Button animate={pending} {...props} disabled={pending || disabled}>
        {children}
      </Button>
    </Form.Submit>
  );
}
