"use server";

import { OrderStatus, Role, TaskStatusType } from "@prisma/client";
import type {
  SupervisorDashboardProductionLine,
  SupervisorDashboardSector,
} from "@/types/supervisor-dashboard.types";
import prisma from "../prisma/prisma";

export async function findSupervisorDashboardData(enterpriseId: string): Promise<{
  sectors: SupervisorDashboardSector[];
  productionLines: SupervisorDashboardProductionLine[];
  activeProductionOrders: number;
  completedPiecesToday: number;
}> {
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const startOfTomorrow = new Date(startOfToday);
  startOfTomorrow.setDate(startOfTomorrow.getDate() + 1);

  const [sectors, productionLines, completedOutput] = await Promise.all([
    prisma.sector.findMany({
      where: { enterpriseId },
      select: {
        id: true,
        name: true,
        status: true,
        sectorUsers: {
          where: {
            userRole: {
              enterpriseId,
              role: Role.OPERATOR,
              active: true,
              blocked: false,
            },
          },
          select: { userRoleId: true },
        },
        _count: { select: { productionLineSectors: true } },
      },
      orderBy: { name: "asc" },
    }),
    prisma.productionLine.findMany({
      where: { enterpriseId },
      select: {
        id: true,
        code: true,
        name: true,
        status: true,
        active: true,
        productionLineSectors: {
          orderBy: { sector_position: "asc" },
          select: { sector: { select: { name: true } } },
        },
        productionOrders: {
          where: { status: OrderStatus.IN_PRODUCTION },
          select: {
            code: true,
            tasks: {
              where: {
                status: TaskStatusType.IN_PROGRESS,
                operatorId: { not: null },
              },
              select: { operator: { select: { user: { select: { name: true } } } } },
            },
          },
        },
      },
      orderBy: { name: "asc" },
    }),
    prisma.productionOutputRecord.aggregate({
      where: {
        recordedAt: { gte: startOfToday, lt: startOfTomorrow },
        productionOrder: { productionLine: { enterpriseId } },
      },
      _sum: { quantity: true },
    }),
  ]);

  return {
    activeProductionOrders: productionLines.reduce(
      (total, line) => total + line.productionOrders.length,
      0
    ),
    completedPiecesToday: completedOutput._sum.quantity ?? 0,
    sectors: sectors.map((sector) => ({
      id: sector.id,
      name: sector.name,
      linesCount: sector._count.productionLineSectors,
      activeOperators: sector.sectorUsers.length,
      status: sector.status,
    })),
    productionLines: productionLines.map((line) => {
      const operatorNames = new Set(
        line.productionOrders.flatMap((order) =>
          order.tasks.flatMap((task) => (task.operator ? [task.operator.user.name] : []))
        )
      );

      return {
        id: line.id,
        code: line.code,
        name: line.name,
        sectors: line.productionLineSectors.map(({ sector }) => sector.name).join(", ") || "-",
        status: line.status,
        active: line.active,
        currentOrders: line.productionOrders.map((order) => order.code).join(", ") || "Nenhuma",
        operators: Array.from(operatorNames).join(", ") || "Sem operador",
      };
    }),
  };
}
