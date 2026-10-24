import { Role } from "@prisma/client";
import type { OperatorTask } from "@/types/operator.types";
import { getServerAuthSession } from "../auth/options";
import KnownError from "../error/known-error";
import prisma from "../prisma/prisma";

export async function findOperatorTasks(language?: string): Promise<OperatorTask[]> {
  const session = await getServerAuthSession(language);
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

  const tasks = await prisma.task.findMany({
    where: {
      operatorId: operatorRole.id,
      sector: {
        enterpriseId: session.currentOrgId,
        sectorUsers: { some: { userRoleId: operatorRole.id } },
      },
    },
    select: {
      id: true,
      code: true,
      name: true,
      description: true,
      priority: true,
      status: true,
      deadline: true,
      createdAt: true,
      startedAt: true,
      completedAt: true,
      pieceImageUrl: true,
      techDrawingLink: true,
      assigner: { select: { user: { select: { name: true } } } },
      productionOrder: { select: { code: true } },
      sector: { select: { name: true } },
      taskObservations: {
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          description: true,
          imgUrl: true,
          techDrawingLink: true,
          createdAt: true,
          operator: { select: { user: { select: { name: true } } } },
        },
      },
    },
    orderBy: [{ priority: "asc" }, { deadline: "asc" }, { createdAt: "asc" }],
  });

  return tasks.map((task) => ({
    id: task.id,
    code: task.code,
    name: task.name,
    description: task.description,
    priority: task.priority,
    status: task.status,
    deadline: task.deadline,
    createdAt: task.createdAt,
    startedAt: task.startedAt,
    completedAt: task.completedAt,
    pieceImageUrl: task.pieceImageUrl,
    techDrawingLink: task.techDrawingLink,
    assignerName: task.assigner?.user.name ?? null,
    productionOrderCode: task.productionOrder.code,
    sectorName: task.sector.name,
    observations: task.taskObservations.map((observation) => ({
      id: observation.id,
      description: observation.description,
      imgUrl: observation.imgUrl,
      techDrawingLink: observation.techDrawingLink,
      createdAt: observation.createdAt,
      operatorName: observation.operator.user.name,
    })),
  }));
}
