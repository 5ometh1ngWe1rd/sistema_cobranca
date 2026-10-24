import { ProductionLine_Sector } from "@prisma/client";

export type FindManyProductionLineSectorParams = {
	productionLineId?: ProductionLine_Sector["productionLineId"];
	sectorId?: ProductionLine_Sector["sectorId"];
};

export type FindUniqueProductionLineSectorParams = {
	productionLineSectorId: ProductionLine_Sector["id"];
};

export type CreateProductionLineSectorParams = {
	productionLineId: ProductionLine_Sector["productionLineId"];
	sectorId: ProductionLine_Sector["sectorId"];
	sector_position: ProductionLine_Sector["sector_position"];
};

export type UpdateProductionLineSectorParams = {
	productionLineSectorId: ProductionLine_Sector["id"];
	productionLineId?: ProductionLine_Sector["productionLineId"];
	sectorId?: ProductionLine_Sector["sectorId"];
	sector_position?: ProductionLine_Sector["sector_position"];
};

export type DeleteProductionLineSectorParams = FindUniqueProductionLineSectorParams;