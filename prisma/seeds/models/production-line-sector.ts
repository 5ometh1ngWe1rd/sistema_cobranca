import { productionLineA, productionLineB, productionLineC, productionLineD, productionLineE, productionLineF } from "./production-line";
import { sectorA, sectorB, sectorC, sectorD, sectorE, sectorF, sectorG } from "./sector";

export const productionLineSectorA = {
	id: "productionLineSectorA",
	productionLineId: productionLineA.id,
	sectorId: sectorA.id,
	sector_position: 1,
};

export const productionLineSectorB = {
	id: "productionLineSectorB",
	productionLineId: productionLineA.id,
	sectorId: sectorB.id,
	sector_position: 2,
};

export const productionLineSectorC = {
	id: "productionLineSectorC",
	productionLineId: productionLineB.id,
	sectorId: sectorC.id,
	sector_position: 1,
};

export const productionLineSectorD = {
	id: "productionLineSectorD",
	productionLineId: productionLineC.id,
	sectorId: sectorA.id,
	sector_position: 1,
};

export const productionLineSectorE = {
	id: "productionLineSectorE",
	productionLineId: productionLineC.id,
	sectorId: sectorB.id,
	sector_position: 2,
};

export const productionLineSectorF = {
	id: "productionLineSectorF",
	productionLineId: productionLineD.id,
	sectorId: sectorC.id,
	sector_position: 1,
};

export const productionLineSectorG = {
	id: "productionLineSectorG",
	productionLineId: productionLineE.id,
	sectorId: sectorD.id,
	sector_position: 1,
};

export const productionLineSectorH = {
	id: "productionLineSectorH",
	productionLineId: productionLineE.id,
	sectorId: sectorE.id,
	sector_position: 2,
};

export const productionLineSectorI = {
	id: "productionLineSectorI",
	productionLineId: productionLineF.id,
	sectorId: sectorF.id,
	sector_position: 1,
};

export const productionLineSectorJ = {
	id: "productionLineSectorJ",
	productionLineId: productionLineF.id,
	sectorId: sectorG.id,
	sector_position: 2,
};