import SchemaValidator from "./schema-validator";
import { z } from "zod";

const setCheckedStateSchema = new SchemaValidator(
  z.object({
    checked: z.coerce.boolean({ message: "setAValidCheckedState" }),
    optionId: z.string({ message: "enterAValidId" }).trim().nonempty({ message: "enterAnId" }),
  })
);

export { setCheckedStateSchema };
