import { Form } from "radix-ui";
import { FormControlProps } from "./types";
import React from "react";

export default function Control({ asChild, children, ...props }: FormControlProps) {
  return (
    <Form.Control asChild={asChild ?? true} {...props}>
      {children}
    </Form.Control>
  );
}
