import { FindManySectorParams, FindUniqueSectorParams } from "@/types/sector.types";
import prisma from "../prisma/prisma";

export async function findSectors(params: FindManySectorParams) {
  const { enterpriseId, search, status } = params;

  return prisma.sector.findMany({
    where: {
      enterpriseId,
      status,
      name: search ? { contains: search, mode: "insensitive" } : undefined,
    },
    include: {
      supervisor: { include: { user: { select: { id: true, name: true } } } },
      sectorUsers: { include: { userRole: { include: { user: { select: { id: true, name: true } } } } } },
      _count: { select: { sectorUsers: true, productionLineSectors: true, tasks: true } },
    },
    orderBy: { name: "asc" },
  });
}

export async function findSector(params: FindUniqueSectorParams & { enterpriseId: string }) {
  const { sectorId, enterpriseId } = params;

  return prisma.sector.findUnique({
    where: { id: sectorId, enterpriseId },
    include: {
      sectorUsers: { include: { userRole: { include: { user: { select: { id: true, name: true } } } } } },
    },
  });
}
