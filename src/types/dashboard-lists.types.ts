import type { Client, ProductionLine, ProductionOrder } from "@prisma/client";

export type DashboardClient = Pick<
  Client,
  "id" | "name" | "cnpj" | "email" | "active" | "createdAt"
>;

export type DashboardProductionOrder = Pick<
  ProductionOrder,
  | "id"
  | "code"
  | "priority"
  | "quantityPlanned"
  | "quantityProduced"
  | "quantityScrapped"
  | "deliveryDate"
  | "status"
> & {
  client: Pick<Client, "name">;
  productionLine: Pick<ProductionLine, "code" | "name">;
};
