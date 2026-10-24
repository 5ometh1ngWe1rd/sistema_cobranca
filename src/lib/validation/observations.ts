import SchemaValidator from "./schema-validator";
import { z } from "zod";

const addTaskObservationSchema = new SchemaValidator(
  z.object({
    description: z.string({ message: "enterAValidDescription" }).trim().min(1, { message: "enterADescription" }),
    operatorId: z.string({ message: "enterAValidOperatorId" }).trim().min(1, { message: "enterAOperatorId" }),
    taskId: z.string({ message: "enterAValidTaskId" }).trim().min(1, { message: "enterATaskId" }),
    imgUrl: z.string({ message: "enterAValidImageUrl" }).trim().url({ message: "enterAValidImageUrl" }).optional(),
    techDrawingLink: z.string({ message: "enterAValidDrawingUrl" }).trim().url({ message: "enterAValidDrawingUrl" }).optional(),
  })
);

const taskObservationContextSchema = new SchemaValidator(
  z.object({
    taskObservationId: z.string({ message: "enterAValidTaskObservationId" }).trim().min(1, { message: "enterATaskObservationId" }).optional(),
    taskId: z.string({ message: "enterAValidTaskId" }).trim().min(1, { message: "enterATaskId" }),
    operatorId: z.string({ message: "enterAValidOperatorId" }).trim().min(1, { message: "enterAOperatorId" }),
  })
);

const updateTaskObservationSchema = new SchemaValidator(
  z.object({
    taskObservationId: z.string({ message: "enterAValidTaskObservationId" }).trim().min(1, { message: "enterATaskObservationId" }),
    description: z.string({ message: "enterAValidDescription" }).trim().min(1, { message: "enterADescription" }).optional(),
    operatorId: z.string({ message: "enterAValidOperatorId" }).trim().min(1, { message: "enterAOperatorId" }).optional(),
    taskId: z.string({ message: "enterAValidTaskId" }).trim().min(1, { message: "enterATaskId" }).optional(),
    imgUrl: z.string({ message: "enterAValidImageUrl" }).trim().url({ message: "enterAValidImageUrl" }).optional(),
    techDrawingLink: z.string({ message: "enterAValidDrawingUrl" }).trim().url({ message: "enterAValidDrawingUrl" }).optional(),
  })
);

const addObservationOrgTaskSchema = addTaskObservationSchema;
const observationOrgTaskSchema = taskObservationContextSchema;
const updateObservationOrgTaskSchema = updateTaskObservationSchema;

export {
  addObservationOrgTaskSchema,
  updateObservationOrgTaskSchema,
  observationOrgTaskSchema,
  addTaskObservationSchema,
  updateTaskObservationSchema,
  taskObservationContextSchema,
};
