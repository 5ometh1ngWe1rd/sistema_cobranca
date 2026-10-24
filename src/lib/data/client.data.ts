"use server";

import type { DashboardClient } from "@/types/dashboard-lists.types";
import prisma from "../prisma/prisma";

export async function findDashboardClients(enterpriseId: string): Promise<DashboardClient[]> {
  return prisma.client.findMany({
    where: { enterpriseId },
    select: {
      id: true,
      name: true,
      cnpj: true,
      email: true,
      active: true,
      createdAt: true,
    },
    orderBy: { name: "asc" },
  });
}
