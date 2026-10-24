"use server";

import { ActionState } from "@/types/commom.types";

import catchAction from "./catch/catch-form-action";
import FormDataConverter from "../utils/form-data-extended.utils";
import prisma from "../prisma/prisma";
import KnownError from "../error/known-error";
import { createEnterpriseSchema, deleteEnterpriseSchema, updateEnterpriseSchema } from "../validation/enterprise";
import { Prisma } from "@prisma/client";

const createEnterprise = catchAction(async (_: ActionState, data: FormData) => {
  const noValidatedData = FormDataConverter.getRecordFrom(data);
  const enterpriseData = await createEnterpriseSchema.extractFormData(noValidatedData);

  const existing = await prisma.enterprise.findUnique({
    where: { cnpj: enterpriseData.cnpj },
  });

  if (existing) {
    throw new KnownError(400, "alreadyExistsUserEmail" as any);
  }

  const enterprise = await prisma.enterprise.create({
    data: {
      name: enterpriseData.name,
      cnpj: enterpriseData.cnpj,
      countryCode: enterpriseData.countryCode,
      imageUrl: enterpriseData.imageUrl ?? null,
      active: enterpriseData.active ?? true,
    },
  });

  return { success: true, id: enterprise.id };
});

const updateEnterprise = catchAction(async (_: ActionState, data: FormData) => {
  const noValidatedData = FormDataConverter.getRecordFrom(data);
  const enterpriseData = await updateEnterpriseSchema.extractFormData(noValidatedData);

  await validateIfEnterpriseExists(enterpriseData.enterpriseId);

  const { enterpriseId, ...rest } = enterpriseData;
  const enterprise = await prisma.enterprise.update({
    where: { id: enterpriseId },
    data: {
      ...rest,
      imageUrl: rest.imageUrl ?? undefined,
    },
  });

  return { success: true, id: enterprise.id };
});

const deleteEnterprise = catchAction(async (_: ActionState, data: FormData) => {
  const noValidatedData = FormDataConverter.getRecordFrom(data);
  const enterpriseData = await deleteEnterpriseSchema.extractFormData(noValidatedData);

  await validateIfEnterpriseExists(enterpriseData.enterpriseId);

  await prisma.enterprise.delete({
    where: { id: enterpriseData.enterpriseId },
  });

  return { success: true };
});

/**
 * Gera o próximo número sequencial da empresa de forma atômica e segura contra concorrência.
 */
async function getNextTaskNumber(tx: Prisma.TransactionClient, enterpriseId: string): Promise<number> {
  const updatedEnterprise = await tx.enterprise.update({
    where: { id: enterpriseId },
    data: {
      taskCounter: {
        increment: 1, // Atômico no PostgreSQL
      },
    },
    select: {
      taskCounter: true,
    },
  });

  return updatedEnterprise.taskCounter;
}

/**
 * Gera o próximo número sequencial de OP da empresa de forma atômica.
 */
async function getNextOrderNumber(tx: Prisma.TransactionClient, enterpriseId: string): Promise<number> {
  const updatedEnterprise = await tx.enterprise.update({
    where: { id: enterpriseId },
    data: {
      orderCounter: {
        increment: 1, // Atômico no PostgreSQL
      },
    },
    select: {
      orderCounter: true,
    },
  });

  return updatedEnterprise.orderCounter;
}

export { createEnterprise, updateEnterprise, deleteEnterprise, getNextTaskNumber, getNextOrderNumber };

async function validateIfEnterpriseExists(enterpriseId: string) {
  const enterprise = await prisma.enterprise.findUnique({
    where: { id: enterpriseId },
  });

  if (!enterprise) {
    throw new KnownError(400, "cannotAssignActionOutsideOrganization" as any);
  }
}
