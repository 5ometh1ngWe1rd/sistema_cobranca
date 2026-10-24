"use server";

import type { DashboardProductionOrder } from "@/types/dashboard-lists.types";
import prisma from "../prisma/prisma";

export async function findDashboardProductionOrders(
  enterpriseId: string
): Promise<DashboardProductionOrder[]> {
  return prisma.productionOrder.findMany({
    where: { productionLine: { enterpriseId } },
    select: {
      id: true,
      code: true,
      priority: true,
      quantityPlanned: true,
      quantityProduced: true,
      quantityScrapped: true,
      deliveryDate: true,
      status: true,
      client: { select: { name: true } },
      productionLine: { select: { code: true, name: true } },
    },
    orderBy: [{ createdAt: "desc" }, { code: "asc" }],
  });
}
