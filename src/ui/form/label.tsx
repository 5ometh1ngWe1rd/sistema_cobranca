import { Form } from "radix-ui";
import { FormLabelProps } from "./types";

export default function Label({ children, required, ...props }: FormLabelProps) {
  return (
    <Form.Label {...props}>
      {children} {required && <span className="text-danger">*</span>}
    </Form.Label>
  );
}
