import { z } from "zod";
import SchemaValidator from "./schema-validator";

const sessionUserActionSchema = new SchemaValidator(
z.object({
    userId: z.string({ message: "enterAValidUserId" }).trim().nonempty({ message: "enterAnUserId" }),
    orgId: z.string({ message: "enterAValidOrgId" }).trim().optional(),
  })
);

export { sessionUserActionSchema };