import SchemaValidator from "./schema-validator";
import { z } from "zod";
import { Priority } from "@prisma/client";

const setTaskPrioritySchema = new SchemaValidator(
  z.object({
    priority: z.nativeEnum(Priority, { message: "enterAValidPriority" }),
    taskId: z.string({ message: "enterAValidTaskId" }).trim().min(1, { message: "enterATaskId" }),
  })
);

const setPriorityOrgActionSchema = setTaskPrioritySchema;
const setPriorityOrgSubActionSchema = setTaskPrioritySchema;
const setPriorityOrgTaskSchema = setTaskPrioritySchema;

export {
  setPriorityOrgActionSchema,
  setPriorityOrgSubActionSchema,
  setPriorityOrgTaskSchema,
  setTaskPrioritySchema,
};
