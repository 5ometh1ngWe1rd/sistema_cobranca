"use server";

import { ActionState } from "@/types/commom.types";

import catchAction from "./catch/catch-form-action";
import FormDataConverter from "../utils/form-data-extended.utils";
import prisma from "../prisma/prisma";
import KnownError from "../error/known-error";
import { getServerAuthSession } from "../auth/options";
import {
  createSectorSchema,
  deleteSectorSchema,
  updateSectorSchema,
  updateSectorUsersSchema,
} from "../validation/sector";

const createSector = catchAction(async (_: ActionState, data: FormData) => {
  const session = await getServerAuthSession();
  const noValidatedData = { ...FormDataConverter.getRecordFrom(data), enterpriseId: session.currentOrgId };
  const sectorData = await createSectorSchema.extractFormData(noValidatedData);

  await validateIfEnterpriseExists(sectorData.enterpriseId);

  if (sectorData.supervisorId) {
    await validateIfUserRoleExists(sectorData.supervisorId, sectorData.enterpriseId);
  }

  const sector = await prisma.sector.create({
    data: {
      name: sectorData.name,
      status: sectorData.status ?? undefined,
      enterpriseId: sectorData.enterpriseId,
      supervisorId: sectorData.supervisorId ?? null,
    },
  });

  return { success: true, id: sector.id };
});

const updateSector = catchAction(async (_: ActionState, data: FormData) => {
  const noValidatedData = FormDataConverter.getRecordFrom(data);
  const sectorData = await updateSectorSchema.extractFormData(noValidatedData);
  const session = await getServerAuthSession();

  await validateIfSectorExists(sectorData.sectorId, session.currentOrgId);

  if (sectorData.supervisorId) {
    await validateIfUserRoleExists(sectorData.supervisorId, session.currentOrgId);
  }

  const { sectorId, ...rest } = sectorData;

  const sector = await prisma.sector.update({
    where: { id: sectorId },
    data: {
      ...rest,
      supervisorId: rest.supervisorId ?? undefined,
    },
  });

  return { success: true, id: sector.id };
});

const deleteSector = catchAction(async (_: ActionState, data: FormData) => {
  const noValidatedData = FormDataConverter.getRecordFrom(data);
  const sectorData = await deleteSectorSchema.extractFormData(noValidatedData);
  const session = await getServerAuthSession();

  await validateIfSectorExists(sectorData.sectorId, session.currentOrgId);

  await prisma.sector.delete({
    where: { id: sectorData.sectorId },
  });

  return { success: true };
});

const updateSectorUsers = catchAction(async (_: ActionState, data: FormData) => {
  const noValidatedData = FormDataConverter.getRecordFrom(data);
  const sectorUsersData = await updateSectorUsersSchema.extractFormData(noValidatedData);
  const session = await getServerAuthSession();

  await validateIfSectorExists(sectorUsersData.sectorId, session.currentOrgId);

  const userRoles = await prisma.userRole.findMany({
    where: {
      enterpriseId: session.currentOrgId,
      userId: { in: sectorUsersData.userIds },
      active: true,
      blocked: false,
    },
    select: { id: true, userId: true, role: true },
    orderBy: { createdAt: "asc" },
  });

  const roleByUserId = new Map<string, (typeof userRoles)[number]>();
  for (const userRole of userRoles) {
    const currentRole = roleByUserId.get(userRole.userId);
    if (!currentRole || userRole.role === "OPERATOR") roleByUserId.set(userRole.userId, userRole);
  }

  await prisma.$transaction(async (transaction) => {
    await transaction.userSector.deleteMany({ where: { sectorId: sectorUsersData.sectorId } });

    const userSectorRows = [...roleByUserId.values()].map(({ id: userRoleId }) => ({
      sectorId: sectorUsersData.sectorId,
      userRoleId,
    }));

    if (userSectorRows.length > 0) {
      await transaction.userSector.createMany({ data: userSectorRows, skipDuplicates: true });
    }
  });

  return { success: true };
});

export { createSector, updateSector, deleteSector, updateSectorUsers };

async function validateIfSectorExists(sectorId: string, enterpriseId: string) {
  const sector = await prisma.sector.findUnique({
    where: { id: sectorId, enterpriseId },
  });

  if (!sector) {
    throw new KnownError(400, "SectorNotRegistered" as any);
  }
}

async function validateIfEnterpriseExists(enterpriseId: string) {
  const enterprise = await prisma.enterprise.findUnique({
    where: { id: enterpriseId },
  });

  if (!enterprise) {
    throw new KnownError(400, "EnterpriseNotRegistered" as any);
  }
}

async function validateIfUserRoleExists(userRoleId: string, enterpriseId: string) {
  const userRole = await prisma.userRole.findUnique({
    where: { id: userRoleId },
  });

  if (!userRole || userRole.enterpriseId !== enterpriseId) {
    throw new KnownError(400, "UserOutsideOrganization" as any);
  }
}
