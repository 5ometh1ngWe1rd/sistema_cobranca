import { OrderStatus, ProductionOrder } from "@prisma/client";

export type FindManyProductionOrderParams = {
  clientId?: ProductionOrder["clientId"];
  productionLineId?: ProductionOrder["productionLineId"];
  status?: OrderStatus;
  code?: ProductionOrder["code"];
  search?: string;
};

export type FindUniqueProductionOrderParams = {
  productionOrderId: ProductionOrder["id"];
};

export type CreateProductionOrderParams = {
  quantityPlanned: ProductionOrder["quantityPlanned"];
  deliveryDate: ProductionOrder["deliveryDate"];
  clientId: ProductionOrder["clientId"];
  productionLineId: ProductionOrder["productionLineId"];
  status?: OrderStatus;
  quantityProduced?: ProductionOrder["quantityProduced"];
  quantityScrapped?: ProductionOrder["quantityScrapped"];
};

export type UpdateProductionOrderParams = {
  productionOrderId: ProductionOrder["id"];
  quantityPlanned?: ProductionOrder["quantityPlanned"];
  quantityProduced?: ProductionOrder["quantityProduced"];
  quantityScrapped?: ProductionOrder["quantityScrapped"];
  deliveryDate?: ProductionOrder["deliveryDate"];
  status?: OrderStatus;
  clientId?: ProductionOrder["clientId"];
  productionLineId?: ProductionOrder["productionLineId"];
};

export type DeleteProductionOrderParams = FindUniqueProductionOrderParams;
