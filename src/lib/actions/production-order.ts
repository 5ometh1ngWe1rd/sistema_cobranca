"use server";

import { ActionState } from "@/types/commom.types";

import catchAction from "./catch/catch-form-action";
import FormDataConverter from "../utils/form-data-extended.utils";
import prisma from "../prisma/prisma";
import KnownError from "../error/known-error";
import {
  createProductionOrderSchema,
  deleteProductionOrderSchema,
  updateProductionOrderSchema,
} from "../validation/production-order";
import { getServerAuthSession } from "../auth/options";
import { Priority, TaskStatusType } from "@prisma/client";
import { getNextOrderNumber, getNextTaskNumber } from "./enterprise";
import { syncProductionOrderPriority } from "../utils/production-order-priority";
import { z } from "zod";

const recordProductionOutputSchema = z.object({
  productionOrderId: z.string().trim().min(1),
  quantity: z.number().int().positive(),
});

export type RecordProductionOutputResult =
  | { success: true; quantityProduced: number; recordedAt: Date }
  | { success: false; error: "missingRequiredFields" | "productionOrderNotFound" };

export async function recordProductionOutput(
  input: unknown
): Promise<RecordProductionOutputResult> {
  const parsedInput = recordProductionOutputSchema.safeParse(input);
  if (!parsedInput.success) {
    return { success: false, error: "missingRequiredFields" };
  }

  const session = await getServerAuthSession();
  const { productionOrderId, quantity } = parsedInput.data;

  return prisma.$transaction(async (transaction) => {
    const productionOrder = await transaction.productionOrder.findFirst({
      where: {
        id: productionOrderId,
        productionLine: { enterpriseId: session.currentOrgId },
      },
      select: { id: true },
    });

    if (!productionOrder) {
      return { success: false, error: "productionOrderNotFound" };
    }

    const updatedOrder = await transaction.productionOrder.update({
      where: { id: productionOrder.id },
      data: { quantityProduced: { increment: quantity } },
      select: { quantityProduced: true },
    });
    const outputRecord = await transaction.productionOutputRecord.create({
      data: { productionOrderId: productionOrder.id, quantity },
      select: { recordedAt: true },
    });

    return {
      success: true,
      quantityProduced: updatedOrder.quantityProduced,
      recordedAt: outputRecord.recordedAt,
    };
  });
}

const createProductionOrder = catchAction(async (_: ActionState, data: FormData) => {
  const noValidatedData = FormDataConverter.getRecordFrom(data);
  const productionOrderData = await createProductionOrderSchema.extractFormData(noValidatedData);

  const session = await getServerAuthSession();

  await validateIfClientExists(productionOrderData.clientId);
  await validateIfProductionLineExists(productionOrderData.productionLineId);

  // Uso de Transação Atômica (OP + Gerar Tarefas da Esteira)
  const productionOrder = await prisma.$transaction(async (tx) => {
    // 1. Busca os setores vinculados à Linha de Produção ordenados pela posição
    const lineSectors = await tx.productionLine_Sector.findMany({
      where: { productionLineId: productionOrderData.productionLineId },
      orderBy: { sector_position: "asc" },
      include: { sector: true },
    });

    if (lineSectors.length === 0) {
      throw new Error("A Linha de Produção selecionada não possui setores configurados.");
    }

    // 2. GERA O CÓDIGO DA ORDEM DE PRODUÇÃO (OP)
    const orderNumber = await getNextOrderNumber(tx, session.currentOrgId);
    const generatedOrderCode = `#OP-${String(orderNumber).padStart(5, "0")}`; // Ex: OP-00012

    // 2. Cria a Ordem de Produção
    const newOrder = await tx.productionOrder.create({
      data: {
        code: generatedOrderCode,
        quantityPlanned: productionOrderData.quantityPlanned,
        quantityProduced: productionOrderData.quantityProduced ?? 0,
        quantityScrapped: productionOrderData.quantityScrapped ?? 0,
        deliveryDate: productionOrderData.deliveryDate,
        priority: productionOrderData.priority ?? Priority.MEDIUM,
        status: productionOrderData.status ?? "PLANNED",
        clientId: productionOrderData.clientId,
        productionLineId: productionOrderData.productionLineId,
      },
    });

    // 3. Monta e incrementa o número de cada tarefa de forma sequencial
    const tasksToCreate = [];

    for (const pls of lineSectors) {
      // OBTÉM O PRÓXIMO NÚMERO ATÔMICO DA EMPRESA
      const taskNumber = await getNextTaskNumber(tx, session.currentOrgId);
      const generatedTaskCode = `#TK-${String(taskNumber).padStart(5, "0")}`; // Ex: #TK-00012

      tasksToCreate.push({
        // Ex: "#TK-00104 - Processamento Corte"
        name: `${generatedTaskCode} - ${pls.sector.name.padEnd(25, "_")}`,
        code: generatedTaskCode,
        description: `Executar lote de ${newOrder.quantityPlanned} peças no setor ${pls.sector.name}.`,
        stepOrder: pls.sector_position,
        status: pls.sector_position === 1 ? TaskStatusType.NOT_STARTED : TaskStatusType.BLOCKED,
        priority: newOrder.priority,
        deadline: newOrder.deliveryDate,
        productionOrderId: newOrder.id,
        sectorId: pls.sectorId,
        assignerId: session.user.id,
      });
    }

    // 4. Grava todas as tarefas da OP em lote
    await tx.task.createMany({
      data: tasksToCreate,
    });

    return newOrder;
  });

  return { success: true, id: productionOrder.id };
});

const updateProductionOrder = catchAction(async (_: ActionState, data: FormData) => {
  const noValidatedData = FormDataConverter.getRecordFrom(data);
  const productionOrderData = await updateProductionOrderSchema.extractFormData(noValidatedData);

  const session = await getServerAuthSession();
  const productionOrderExists = await prisma.productionOrder.findFirst({
    where: {
      id: productionOrderData.productionOrderId,
      productionLine: { enterpriseId: session.currentOrgId },
    },
    select: { id: true },
  });

  if (!productionOrderExists) {
    throw new KnownError(400, "cannotAssignActionOutsideOrganization" as any);
  }

  if (productionOrderData.clientId) {
    await validateIfClientExists(productionOrderData.clientId);
  }

  if (productionOrderData.productionLineId) {
    await validateIfProductionLineExists(productionOrderData.productionLineId);
  }

  const { productionOrderId, priority, ...rest } = productionOrderData;

  const productionOrder = await prisma.$transaction(async (tx) => {
    const updatedProductionOrder = await tx.productionOrder.update({
      where: { id: productionOrderId },
      data: {
        ...rest,
        quantityProduced: rest.quantityProduced ?? undefined,
        quantityScrapped: rest.quantityScrapped ?? undefined,
        status: rest.status ?? undefined,
      },
    });

    if (priority !== undefined) {
      await syncProductionOrderPriority(tx, productionOrderId, priority);
    }

    return updatedProductionOrder;
  });

  return { success: true, id: productionOrder.id };
});

const deleteProductionOrder = catchAction(async (_: ActionState, data: FormData) => {
  const noValidatedData = FormDataConverter.getRecordFrom(data);
  const productionOrderData = await deleteProductionOrderSchema.extractFormData(noValidatedData);

  await validateIfProductionOrderExists(productionOrderData.productionOrderId);

  await prisma.productionOrder.delete({
    where: { id: productionOrderData.productionOrderId },
  });

  return { success: true };
});

export { createProductionOrder, updateProductionOrder, deleteProductionOrder };

async function validateIfProductionOrderExists(productionOrderId: string) {
  const productionOrder = await prisma.productionOrder.findUnique({
    where: { id: productionOrderId },
  });

  if (!productionOrder) {
    throw new KnownError(400, "cannotAssignActionOutsideOrganization" as any);
  }
}

async function validateIfClientExists(clientId: string) {
  const client = await prisma.client.findUnique({
    where: { id: clientId },
  });

  if (!client) {
    throw new KnownError(400, "cannotAssignActionOutsideOrganization" as any);
  }
}

async function validateIfProductionLineExists(productionLineId: string) {
  const productionLine = await prisma.productionLine.findUnique({
    where: { id: productionLineId },
  });

  if (!productionLine) {
    throw new KnownError(400, "cannotAssignActionOutsideOrganization" as any);
  }
}
