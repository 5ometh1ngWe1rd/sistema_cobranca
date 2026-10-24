"use server";

import { Role, TaskStatusType } from "@prisma/client";
import { z } from "zod";
import type {
  OperatorTaskMutationInput,
  OperatorTaskMutationResult,
  OperatorTaskObservation,
} from "@/types/operator.types";
import { getServerAuthSession } from "../auth/options";
import KnownError from "../error/known-error";
import prisma from "../prisma/prisma";

const mutationInputSchema = z.discriminatedUnion("operation", [
  z.object({ taskId: z.string().trim().min(1), operation: z.literal("start") }),
  z.object({ taskId: z.string().trim().min(1), operation: z.literal("pause") }),
  z.object({
    taskId: z.string().trim().min(1),
    operation: z.literal("complete"),
    description: z.string(),
  }),
]);

export async function mutateOperatorTask(
  input: OperatorTaskMutationInput
): Promise<OperatorTaskMutationResult> {
  try {
    const parsedInput = mutationInputSchema.safeParse(input);
    if (!parsedInput.success) {
      throw new KnownError(400, "missingRequiredFields");
    }

    const session = await getServerAuthSession();
    const operatorRole = await prisma.userRole.findFirst({
      where: {
        userId: session.user.id,
        enterpriseId: session.currentOrgId,
        role: Role.OPERATOR,
        active: true,
        blocked: false,
      },
      select: { id: true },
    });

    if (!operatorRole) {
      throw new KnownError(403, "operatorRoleRequired");
    }

    return await prisma.$transaction(async (transaction) => {
      const task = await transaction.task.findFirst({
        where: {
          id: parsedInput.data.taskId,
          operatorId: operatorRole.id,
          sector: {
            enterpriseId: session.currentOrgId,
            sectorUsers: { some: { userRoleId: operatorRole.id } },
          },
        },
        select: { id: true, status: true, startedAt: true },
      });

      if (!task) {
        throw new KnownError(404, "taskNotFound");
      }

      const now = new Date();
      let status: TaskStatusType;
      let startedAt: Date | null = task.startedAt;
      let completedAt: Date | null = null;
      let observation: OperatorTaskObservation | null = null;

      if (parsedInput.data.operation === "start") {
        if (task.status !== TaskStatusType.NOT_STARTED && task.status !== TaskStatusType.PENDING) {
          throw new KnownError(409, "operatorTaskStateChanged");
        }
        status = TaskStatusType.IN_PROGRESS;
        startedAt = now;
      } else if (parsedInput.data.operation === "pause") {
        if (task.status !== TaskStatusType.IN_PROGRESS) {
          throw new KnownError(409, "operatorTaskStateChanged");
        }
        status = TaskStatusType.PENDING;
        startedAt = null;
      } else {
        if (task.status !== TaskStatusType.IN_PROGRESS) {
          throw new KnownError(409, "operatorTaskStateChanged");
        }

        status = TaskStatusType.PENDING_APPROVAL;
        completedAt = now;
        const description = parsedInput.data.description.trim();

        if (description) {
          const createdObservation = await transaction.taskObservation.create({
            data: {
              taskId: task.id,
              operatorId: operatorRole.id,
              description,
            },
            select: {
              id: true,
              description: true,
              imgUrl: true,
              techDrawingLink: true,
              createdAt: true,
            },
          });
          observation = {
            ...createdObservation,
            operatorName: session.user.name,
          };
        }
      }

      const updateResult = await transaction.task.updateMany({
        where: { id: task.id, operatorId: operatorRole.id, status: task.status },
        data: {
          status,
          startedAt,
          completedAt,
        },
      });

      if (updateResult.count !== 1) {
        throw new KnownError(409, "operatorTaskStateChanged");
      }

      return { success: true, status, startedAt, completedAt, observation };
    });
  } catch (error) {
    if (error instanceof KnownError) {
      return { success: false, error: error.message };
    }
    throw error;
  }
}
