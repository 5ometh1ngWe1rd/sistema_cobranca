"use server";

import { ActionState } from "@/types/commom.types";

import catchAction from "./catch/catch-form-action";
import FormDataConverter from "../utils/form-data-extended.utils";
import prisma from "../prisma/prisma";
import KnownError from "../error/known-error";
import { setTaskPrioritySchema } from "../validation/priority";
import { syncProductionOrderPriority } from "../utils/production-order-priority";
import { updateProductionOrder } from "./production-order";

const setTaskPriority = catchAction(async (_: ActionState, data: FormData) => {
  const noValidatedData = FormDataConverter.getRecordFrom(data);
  const taskPriority = await setTaskPrioritySchema.extractFormData(noValidatedData);

  const task = await prisma.task.findUnique({
    where: { id: taskPriority.taskId },
    select: { productionOrderId: true },
  });

  if (!task) {
    throw new KnownError(400, "taskNotFound");
  }

  await prisma.$transaction(async (transaction) => {
    await syncProductionOrderPriority(transaction, task.productionOrderId, taskPriority.priority);
  });

  return { success: true };
});

const setProductionOrderPriority = async (state: ActionState, data: FormData) =>
  updateProductionOrder(state, data);

const setPriorityOrgAction = setTaskPriority;
const setPriorityOrgSubAction = setTaskPriority;
const setPriorityOrgTask = setTaskPriority;

export {
  setTaskPriority,
  setProductionOrderPriority,
  setPriorityOrgAction,
  setPriorityOrgSubAction,
  setPriorityOrgTask,
};
