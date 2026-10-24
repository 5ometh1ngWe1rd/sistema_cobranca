import { LineStatus, ProductionLine } from "@prisma/client";

export type FindManyProductionLineParams = {
  enterpriseId?: ProductionLine["enterpriseId"];
  search?: string;
  status?: LineStatus;
  code?: ProductionLine["code"];
  active?: ProductionLine["active"];
};

export type FindUniqueProductionLineParams = {
  productionLineId: ProductionLine["id"];
};

export type CreateProductionLineParams = {
  name: ProductionLine["name"];
  length_line: ProductionLine["length_line"];
  enterpriseId: ProductionLine["enterpriseId"];
  status?: LineStatus;
  active?: ProductionLine["active"];
};

export type UpdateProductionLineParams = {
  productionLineId: ProductionLine["id"];
  name?: ProductionLine["name"];
  length_line?: ProductionLine["length_line"];
  enterpriseId?: ProductionLine["enterpriseId"];
  status?: LineStatus;
  active?: ProductionLine["active"];
};

export type DeleteProductionLineParams = FindUniqueProductionLineParams;
