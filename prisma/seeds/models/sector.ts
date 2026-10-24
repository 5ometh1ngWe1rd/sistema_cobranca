import { SectorStatus } from "@prisma/client";
import { enterpriseA, enterpriseB } from "./enterprise";

export const sectorA = {
	id: "sectorA",
	name: "Montagem",
	status: SectorStatus.NORMAL,
	enterpriseId: enterpriseA.id,
};

export const sectorB = {
	id: "sectorB",
	name: "Inspecao de Qualidade",
	status: SectorStatus.NORMAL,
	enterpriseId: enterpriseA.id,
};

export const sectorC = {
	id: "sectorC",
	name: "Embalagem",
	status: SectorStatus.ALERT,
	enterpriseId: enterpriseB.id,
};

export const sectorD = {
	id: "sectorD",
	name: "Corte de Madeira",
	status: SectorStatus.STOPPED,
	enterpriseId: enterpriseA.id,
};

export const sectorE = {
	id: "sectorE",
	name: "Montagem de Mobiliário",
	status: SectorStatus.NORMAL,
	enterpriseId: enterpriseA.id,
};

export const sectorF = {
	id: "sectorF",
	name: "Soldagem",
	status: SectorStatus.NORMAL,
	enterpriseId: enterpriseB.id,
};

export const sectorG = {
	id: "sectorG",
	name: "Teste de Estanqueidade",
	status: SectorStatus.NORMAL,
	enterpriseId: enterpriseB.id,
};