import type { Priority, Prisma } from "@prisma/client";

export async function syncProductionOrderPriority(
  transaction: Prisma.TransactionClient,
  productionOrderId: string,
  priority: Priority
) {
  await transaction.productionOrder.update({
    where: { id: productionOrderId },
    data: { priority },
  });

  await transaction.task.updateMany({
    where: { productionOrderId },
    data: { priority },
  });
}
