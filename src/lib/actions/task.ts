"use server";

import { ActionState } from "@/types/commom.types";
import { TaskStatusType } from "@prisma/client";

import catchAction from "./catch/catch-form-action";
import FormDataConverter from "../utils/form-data-extended.utils";
import prisma from "../prisma/prisma";
import KnownError from "../error/known-error";
import {
  addTaskObservationSchema,
  taskObservationContextSchema,
  updateTaskObservationSchema,
} from "../validation/observations";
import {
  createTaskSchema,
  deleteTaskSchema,
  updateTaskSchema,
} from "../validation/task";

const createTask = catchAction(async (_: ActionState, data: FormData) => {
  const noValidatedData = FormDataConverter.getRecordFrom(data);
  const taskData = await createTaskSchema.extractFormData(noValidatedData);
  const productionOrder = await prisma.productionOrder.findUnique({
    where: { id: taskData.productionOrderId },
    select: { priority: true },
  });

  if (!productionOrder) {
    throw new KnownError(400, "cannotAssignActionOutsideOrganization" as any);
  }

  const createdTask = await prisma.task.create({
    data: {
      ...taskData,
      priority: productionOrder.priority,
      status: taskData.status ?? TaskStatusType.NOT_STARTED,
    },
  });

  return { success: true, id: createdTask.id };
});

const updateTask = catchAction(async (_: ActionState, data: FormData) => {
  const noValidatedData = FormDataConverter.getRecordFrom(data);
  const taskData = await updateTaskSchema.extractFormData(noValidatedData);

  const { taskId, ...taskValues } = taskData;

  const existingTask = await prisma.task.findUnique({
    where: { id: taskId },
    select: { productionOrderId: true },
  });
  if (!existingTask) {
    throw new KnownError(400, "taskNotFound");
  }

  const productionOrderId = taskValues.productionOrderId ?? existingTask.productionOrderId;
  const updatedTask = await prisma.$transaction(async (transaction) => {
    const productionOrder = await transaction.productionOrder.findUnique({
      where: { id: productionOrderId },
      select: { priority: true },
    });
    if (!productionOrder) {
      throw new KnownError(400, "cannotAssignActionOutsideOrganization" as any);
    }

    return transaction.task.update({
      where: { id: taskId },
      data: {
        ...taskValues,
        priority: productionOrder.priority,
      },
    });
  });

  return { success: true, id: updatedTask.id };
});

const deleteTask = catchAction(async (_: ActionState, data: FormData) => {
  const noValidatedData = FormDataConverter.getRecordFrom(data);
  const taskData = await deleteTaskSchema.extractFormData(noValidatedData);

  await validateIfTaskExists(taskData.taskId);

  await prisma.task.delete({
    where: { id: taskData.taskId },
  });

  return { success: true };
});

const addTaskObservation = catchAction(async (_: ActionState, data: FormData) => {
  const noValidatedData = FormDataConverter.getRecordFrom(data);
  const observationData = await addTaskObservationSchema.extractFormData(noValidatedData);

  await validateIfTaskExists(observationData.taskId);
  await validateIfUserRoleExists(observationData.operatorId);

  const observation = await prisma.taskObservation.create({
    data: {
      description: observationData.description,
      imgUrl: observationData.imgUrl ?? null,
      techDrawingLink: observationData.techDrawingLink ?? null,
      operatorId: observationData.operatorId,
      taskId: observationData.taskId,
    },
  });

  return { success: true, id: observation.id };
});

const updateTaskObservation = catchAction(async (prevState: ActionState, data: FormData) => {
  const noValidatedData = FormDataConverter.getRecordFrom(data);
  const observationPayload = await updateTaskObservationSchema.extractFormData(noValidatedData);
  const context = await taskObservationContextSchema.extractFormData(prevState?.bindedData ?? {});

  const observationId = observationPayload.taskObservationId ?? context.taskObservationId;

  if (!observationId) {
    throw new KnownError(400, "missingRequiredFields");
  }

  await validateIfTaskObservationExists(observationId);
  await validateIfTaskExists(context.taskId ?? observationPayload.taskId ?? "");
  await validateIfUserRoleExists(context.operatorId ?? observationPayload.operatorId ?? "");

  const updatedObservation = await prisma.taskObservation.update({
    where: { id: observationId },
    data: {
      description: observationPayload.description,
      imgUrl: observationPayload.imgUrl,
      techDrawingLink: observationPayload.techDrawingLink,
      operatorId: observationPayload.operatorId,
      taskId: observationPayload.taskId,
    },
  });

  return { success: true, id: updatedObservation.id };
});

export { createTask, updateTask, deleteTask, addTaskObservation, updateTaskObservation };

async function validateIfTaskExists(taskId: string) {
  const task = await prisma.task.findUnique({
    where: { id: taskId },
  });

  if (!task) {
    throw new KnownError(400, "taskNotFound");
  }
}

async function validateIfUserRoleExists(userRoleId: string) {
  const userRole = await prisma.userRole.findUnique({
    where: { id: userRoleId },
  });

  if (!userRole) {
    throw new KnownError(400, "userAssignedOutsideOrganization");
  }
}

async function validateIfTaskObservationExists(taskObservationId: string) {
  const observation = await prisma.taskObservation.findUnique({
    where: { id: taskObservationId },
  });

  if (!observation) {
    throw new KnownError(400, "taskNotFound");
  }
}
