"use server";

import type { Role } from "@prisma/client";
import prisma from "../prisma/prisma";

export async function findUsers(params: { enterpriseId: string; search?: string; role?: Role }) {
  const { enterpriseId, search, role } = params;

  return prisma.user.findMany({
    where: {
      userRoles: { some: { enterpriseId, role, active: true, blocked: false } },
      name: search ? { contains: search, mode: "insensitive" } : undefined,
    },
    select: {
      id: true,
      name: true,
      email: true,
      imageUrl: true,
      updatedAt: true,
      userRoles: { where: { enterpriseId, active: true, blocked: false } },
    },
    orderBy: { name: "asc" },
  });
}

export async function findUserByEmail(email: string) {
  return prisma.user.findUnique({
    where: { email },
    include: { userRoles: true },
  });
}
