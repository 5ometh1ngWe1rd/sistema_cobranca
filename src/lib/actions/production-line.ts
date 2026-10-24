"use server";

import { ActionState } from "@/types/commom.types";

import catchAction from "./catch/catch-form-action";
import FormDataConverter from "../utils/form-data-extended.utils";
import prisma from "../prisma/prisma";
import KnownError from "../error/known-error";
import {
  createProductionLineSchema,
  deleteProductionLineSchema,
  updateProductionLineSchema,
} from "../validation/production-line";
import { getServerAuthSession } from "../auth/options";

const createProductionLine = catchAction(async (_: ActionState, data: FormData) => {
  const noValidatedData = FormDataConverter.getRecordFrom(data);
  const productionLineData = await createProductionLineSchema.extractFormData(noValidatedData);

  const session = await getServerAuthSession();

  if (session.currentOrgId !== productionLineData.enterpriseId) {
    throw new KnownError(400, "cannotAssignActionOutsideOrganization" as any);
  }

  await validateIfEnterpriseExists(productionLineData.enterpriseId);
  const productionLineCode = await getProductionLineCode(productionLineData.enterpriseId);
  const generatedProductionLineCode = `#LP-${String(productionLineCode).padStart(4, "0")}`; // Ex: LP-0104

  const productionLine = await prisma.productionLine.create({
    data: {
      code: generatedProductionLineCode,
      name: productionLineData.name,
      length_line: productionLineData.length_line,
      enterpriseId: productionLineData.enterpriseId,
      status: productionLineData.status ?? undefined,
      active: productionLineData.active ?? true,
    },
  });

  return { success: true, id: productionLine.id };
});

const updateProductionLine = catchAction(async (_: ActionState, data: FormData) => {
  const noValidatedData = FormDataConverter.getRecordFrom(data);
  const productionLineData = await updateProductionLineSchema.extractFormData(noValidatedData);

  await validateIfProductionLineExists(productionLineData.productionLineId);

  if (productionLineData.enterpriseId) {
    await validateIfEnterpriseExists(productionLineData.enterpriseId);
  }

  const { productionLineId, ...rest } = productionLineData;
  const productionLine = await prisma.productionLine.update({
    where: { id: productionLineId },
    data: {
      ...rest,
      status: rest.status ?? undefined,
      active: rest.active ?? undefined,
    },
  });

  return { success: true, id: productionLine.id };
});

const deleteProductionLine = catchAction(async (_: ActionState, data: FormData) => {
  const noValidatedData = FormDataConverter.getRecordFrom(data);
  const productionLineData = await deleteProductionLineSchema.extractFormData(noValidatedData);

  await validateIfProductionLineExists(productionLineData.productionLineId);

  await prisma.productionLine.delete({
    where: { id: productionLineData.productionLineId },
  });

  return { success: true };
});

export { createProductionLine, updateProductionLine, deleteProductionLine };

async function validateIfProductionLineExists(productionLineId: string) {
  const productionLine = await prisma.productionLine.findUnique({
    where: { id: productionLineId },
  });

  if (!productionLine) {
    throw new KnownError(400, "cannotAssignActionOutsideOrganization" as any);
  }
}

async function validateIfEnterpriseExists(enterpriseId: string) {
  const enterprise = await prisma.enterprise.findUnique({
    where: { id: enterpriseId },
  });

  if (!enterprise) {
    throw new KnownError(400, "cannotAssignActionOutsideOrganization" as any);
  }
}

async function getProductionLineCode(enterpriseId: string): Promise<number> {
  const enterprise = await prisma.enterprise.findUnique({
    where: { id: enterpriseId },
    select: { productionLines: true },
  });

  if (!enterprise) {
    throw new KnownError(400, "cannotAssignActionOutsideOrganization" as any);
  }

  return enterprise?.productionLines.length + 1;
}
