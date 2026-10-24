"use server";

import { ActionState } from "@/types/commom.types";

import catchAction from "./catch/catch-form-action";
import FormDataConverter from "../utils/form-data-extended.utils";
import prisma from "../prisma/prisma";
import KnownError from "../error/known-error";
import {
  createClientSchema,
  deleteClientSchema,
  updateClientSchema,
} from "../validation/client";

const createClient = catchAction(async (_: ActionState, data: FormData) => {
  const noValidatedData = FormDataConverter.getRecordFrom(data);
  const clientData = await createClientSchema.extractFormData(noValidatedData);

  await validateIfEnterpriseExists(clientData.enterpriseId);

  const client = await prisma.client.create({
    data: {
      name: clientData.name,
      cnpj: clientData.cnpj,
      email: clientData.email ?? null,
      active: clientData.active ?? true,
      enterpriseId: clientData.enterpriseId,
    },
  });

  return { success: true, id: client.id };
});

const updateClient = catchAction(async (_: ActionState, data: FormData) => {
  const noValidatedData = FormDataConverter.getRecordFrom(data);
  const clientData = await updateClientSchema.extractFormData(noValidatedData);

  await validateIfClientExists(clientData.clientId);

  if (clientData.enterpriseId) {
    await validateIfEnterpriseExists(clientData.enterpriseId);
  }

  const { clientId, ...rest } = clientData;

  const client = await prisma.client.update({
    where: { id: clientId },
    data: {
      ...rest,
      email: rest.email ?? undefined,
      active: rest.active ?? undefined,
    },
  });

  return { success: true, id: client.id };
});

const deleteClient = catchAction(async (_: ActionState, data: FormData) => {
  const noValidatedData = FormDataConverter.getRecordFrom(data);
  const clientData = await deleteClientSchema.extractFormData(noValidatedData);

  await validateIfClientExists(clientData.clientId);

  await prisma.client.delete({
    where: { id: clientData.clientId },
  });

  return { success: true };
});

export { createClient, updateClient, deleteClient };

async function validateIfClientExists(clientId: string) {
  const client = await prisma.client.findUnique({
    where: { id: clientId },
  });

  if (!client) {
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
