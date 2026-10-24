import { z } from "zod";
import SchemaValidator from "./schema-validator";

const signInFormSchema = new SchemaValidator(
  z.object({
    email: z.string().email({ message: "Please enter a valid email." }).trim(),
    password: z
      .string()
      //.min(8, { message: "Be at least 8 characters long" })
      //.regex(/[a-zA-Z]/, { message: "Contain at least one letter." })
      //.regex(/[0-9]/, { message: "Contain at least one number." })
      // .regex(/[^a-zA-Z0-9]/, {
      //   message: "Contain at least one special character.",
      // })
      .trim(),
  })
);

export type SignInSchema = z.infer<typeof signInFormSchema.schema>;

export { signInFormSchema };
