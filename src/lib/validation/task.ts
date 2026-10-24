import { Priority, TaskStatusType } from "@prisma/client";
import { z } from "zod";
import SchemaValidator from "./schema-validator";

const findManyTaskSchema = new SchemaValidator(
  z.object({
    sectorId: z.string({ message: "enterAValidSectorId" }).trim().min(1, { message: "enterASectorId" }).optional(),
    productionOrderId: z.string({ message: "enterAValidProductionOrderId" }).trim().min(1, { message: "enterAProductionOrderId" }).optional(),
    operatorId: z.string({ message: "enterAValidOperatorId" }).trim().min(1, { message: "enterAOperatorId" }).optional(),
    assignerId: z.string({ message: "enterAValidAssignerId" }).trim().min(1, { message: "enterAAssignerId" }).optional(),
    status: z.nativeEnum(TaskStatusType, { message: "enterAValidTaskStatus" }).optional(),
    priority: z.nativeEnum(Priority, { message: "enterAValidPriority" }).optional(),
    search: z.string({ message: "enterAValidSearch" }).trim().optional(),
  })
);

const findUniqueTaskSchema = new SchemaValidator(
  z.object({
    taskId: z.string({ message: "enterAValidTaskId" }).trim().min(1, { message: "enterATaskId" }),
  })
);

const createTaskSchema = new SchemaValidator(
  z.object({
    code: z.string({ message: "enterAValidCode" }).trim().min(1, { message: "enterACode" }),
    name: z.string({ message: "enterAValidName" }).trim().min(1, { message: "enterAName" }),
    description: z.string({ message: "enterAValidDescription" }).trim().min(1, { message: "enterADescription" }),
    priority: z.nativeEnum(Priority, { message: "enterAValidPriority" }),
    stepOrder: z.number({ message: "enterAValidStepOrder" }).int({ message: "enterAValidStepOrder" }).min(1, { message: "enterAValidStepOrder" }),
    deadline: z.coerce.date({ message: "enterAValidDeadline" }),
    sectorId: z.string({ message: "enterAValidSectorId" }).trim().min(1, { message: "enterASectorId" }),
    productionOrderId: z.string({ message: "enterAValidProductionOrderId" }).trim().min(1, { message: "enterAProductionOrderId" }),
    status: z.nativeEnum(TaskStatusType, { message: "enterAValidTaskStatus" }).optional(),
    pieceImageUrl: z.string({ message: "enterAValidImageUrl" }).trim().url({ message: "enterAValidImageUrl" }).optional(),
    techDrawingLink: z.string({ message: "enterAValidDrawingUrl" }).trim().url({ message: "enterAValidDrawingUrl" }).optional(),
    operatorId: z.string({ message: "enterAValidOperatorId" }).trim().min(1, { message: "enterAOperatorId" }).optional(),
    assignerId: z.string({ message: "enterAValidAssignerId" }).trim().min(1, { message: "enterAAssignerId" }).optional(),
  })
);

const updateTaskSchema = new SchemaValidator(
  z.object({
    taskId: z.string({ message: "enterAValidTaskId" }).trim().min(1, { message: "enterATaskId" }),
    code: z.string({ message: "enterAValidCode" }).trim().min(1, { message: "enterACode" }).optional(),
    name: z.string({ message: "enterAValidName" }).trim().min(1, { message: "enterAName" }).optional(),
    description: z.string({ message: "enterAValidDescription" }).trim().min(1, { message: "enterADescription" }).optional(),
    priority: z.nativeEnum(Priority, { message: "enterAValidPriority" }).optional(),
    stepOrder: z.number({ message: "enterAValidStepOrder" }).int({ message: "enterAValidStepOrder" }).min(1, { message: "enterAValidStepOrder" }).optional(),
    deadline: z.coerce.date({ message: "enterAValidDeadline" }).optional(),
    startedAt: z.coerce.date({ message: "enterAValidStartedAt" }).optional(),
    completedAt: z.coerce.date({ message: "enterAValidCompletedAt" }).optional(),
    approved: z.boolean({ message: "enterAValidApprovedFlag" }).optional(),
    approvedBy: z.string({ message: "enterAValidApprovedBy" }).trim().min(1, { message: "enterAApprovedBy" }).optional(),
    status: z.nativeEnum(TaskStatusType, { message: "enterAValidTaskStatus" }).optional(),
    pieceImageUrl: z.string({ message: "enterAValidImageUrl" }).trim().url({ message: "enterAValidImageUrl" }).optional(),
    techDrawingLink: z.string({ message: "enterAValidDrawingUrl" }).trim().url({ message: "enterAValidDrawingUrl" }).optional(),
    operatorId: z.string({ message: "enterAValidOperatorId" }).trim().min(1, { message: "enterAOperatorId" }).optional(),
    assignerId: z.string({ message: "enterAValidAssignerId" }).trim().min(1, { message: "enterAAssignerId" }).optional(),
    sectorId: z.string({ message: "enterAValidSectorId" }).trim().min(1, { message: "enterASectorId" }).optional(),
    productionOrderId: z.string({ message: "enterAValidProductionOrderId" }).trim().min(1, { message: "enterAProductionOrderId" }).optional(),
  })
);

const deleteTaskSchema = findUniqueTaskSchema;

export {
  findManyTaskSchema,
  findUniqueTaskSchema,
  createTaskSchema,
  updateTaskSchema,
  deleteTaskSchema,
};
