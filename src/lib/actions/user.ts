"use server";

import { Role } from "@prisma/client";
import { ActionState } from "@/types/commom.types";

import { getServerAuthSession } from "../auth/options";
import catchAction from "./catch/catch-form-action";
import FormDataConverter from "../utils/form-data-extended.utils";
import prisma from "../prisma/prisma";
import KnownError from "../error/known-error";
import {
  deleteUserRoleSchema,
  updateUserSectorsSchema,
  updateUserRolesSchema,
  updateUserSchema,
  createUserSchema,
} from "../validation/user";

const createUser = catchAction(async (_: ActionState, data: FormData) => {
  const noValidatedUserData = FormDataConverter.getRecordFrom(data);
  const userData = await createUserSchema.extractFormData(noValidatedUserData);
  const session = await getServerAuthSession();

  const existingUser = await prisma.user.findUnique({
    where: { email: userData.email },
  });

  if (existingUser) {
    const userRole = await prisma.userRole.findFirst({
      where: {
        userId: existingUser.id,
        enterpriseId: session.currentOrgId,
      },
    });

    if (!userRole) {
      await prisma.userRole.create({
        data: {
          userId: existingUser.id,
          enterpriseId: session.currentOrgId,
          role: userData.role ?? Role.OPERATOR,
        },
      });
    }

    return { success: true, id: existingUser.id };
  }

  const createdUser = await prisma.user.create({
    data: {
      name: userData.name,
      email: userData.email,
      password: userData.password,
      isEmailVerified: userData.isEmailVerified ?? false,
      active: userData.active ?? true,
      userRoles: {
        create: {
          role: userData.role ?? Role.OPERATOR,
          enterpriseId: session.currentOrgId,
        },
      },
    },
  });

  return { success: true, id: createdUser.id };
});

const updateUser = catchAction(async (prevState: ActionState, data: FormData) => {
  const noValidatedUserData = {
    ...prevState?.bindedData,
    ...FormDataConverter.getRecordFrom(data),
  };
  const userData = await updateUserSchema.extractFormData(noValidatedUserData);

  await validateIfUserExists(userData.userId);

  const updatedUser = await prisma.user.update({
    where: { id: userData.userId },
    data: {
      name: userData.name,
      email: userData.email,
      password: userData.password,
      isEmailVerified: userData.isEmailVerified,
      active: userData.active,
    },
  });

  return { success: true, id: updatedUser.id };
});

const updateUserSectors = catchAction(async (_: ActionState, data: FormData) => {
  const noValidatedUserData = FormDataConverter.getRecordFrom(data);
  const userData = await updateUserSectorsSchema.extractFormData(noValidatedUserData);
  const session = await getServerAuthSession();

  const userRole = await prisma.userRole.findFirst({
    where: {
      userId: userData.userId,
      enterpriseId: session.currentOrgId,
    },
  });

  if (!userRole) {
    throw new KnownError(400, "cannotAssignUserNotRegistered" as any);
  }

  await prisma.userSector.deleteMany({
    where: {
      userRoleId: userRole.id,
    },
  });

  if (userData.sectorIds.length > 0) {
    await prisma.userSector.createMany({
      data: userData.sectorIds.map((sectorId) => ({
        userRoleId: userRole.id,
        sectorId: sectorId,
      })),
      skipDuplicates: true,
    });
  }

  return { success: true };
});

const updateUserRoles = catchAction(async (_: ActionState, data: FormData) => {
  const noValidatedUserData = FormDataConverter.getRecordFrom(data);
  const userData = await updateUserRolesSchema.extractFormData(noValidatedUserData);
  const session = await getServerAuthSession();

  await validateIfUserExists(userData.userId);

  await prisma.userRole.deleteMany({
    where: {
      userId: userData.userId,
      enterpriseId: session.currentOrgId,
    },
  });

  if (userData.roles.length > 0) {
    await prisma.userRole.createMany({
      data: userData.roles.map((role) => ({
        userId: userData.userId,
        enterpriseId: session.currentOrgId,
        role,
        active: true,
        blocked: false,
      })),
      skipDuplicates: true,
    });
  }

  return { success: true };
});

const deleteOrganizationUserRoles = catchAction(async (_: ActionState, data: FormData) => {
  const noValidatedUserData = FormDataConverter.getRecordFrom(data);
  const userData = await deleteUserRoleSchema.extractFormData(noValidatedUserData);
  const session = await getServerAuthSession();

  await validateIfUserExists(userData.userId);

  await prisma.userSector.deleteMany({
    where: {
      userRole: {
        userId: userData.userId,
        enterpriseId: session.currentOrgId,
      },
    },
  });

  await prisma.userRole.deleteMany({
    where: {
      userId: userData.userId,
      enterpriseId: session.currentOrgId,
    },
  });

  return { success: true };
});

const blockOrganizationUser = catchAction(async (_: ActionState, data: FormData) => {
  const noValidatedUserData = FormDataConverter.getRecordFrom(data);
  const userId = noValidatedUserData.userId as string | undefined;
  const blocked = noValidatedUserData.blocked === true || noValidatedUserData.blocked === "true";

  if (!userId) {
    throw new KnownError(400, "pleaseProvideValidString" as any);
  }

  const session = await getServerAuthSession();

  await validateIfUserExists(userId);

  await prisma.userRole.updateMany({
    where: {
      userId,
      enterpriseId: session.currentOrgId,
    },
    data: {
      blocked,
    },
  });

  return { success: true };
});

export {
  createUser,
  updateUser,
  updateUserSectors,
  updateUserRoles,
  deleteOrganizationUserRoles,
  blockOrganizationUser,
};

async function validateIfUserExists(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user) {
    throw new KnownError(400, "cannotAssignUserNotRegistered" as any);
  }
}
