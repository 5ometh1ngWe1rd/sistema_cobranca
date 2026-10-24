import { LineStatus } from "@prisma/client";
import { enterpriseA, enterpriseB } from "./enterprise";

export const productionLineA = {
	id: "productionLineA",
	code: "LIN-001",
	name: "Linha de Montagem A",
	length_line: "42m",
	status: LineStatus.OPERATING,
	enterpriseId: enterpriseA.id,
};

export const productionLineB = {
	id: "productionLineB",
	code: "LIN-002",
	name: "Linha de Montagem B",
	length_line: "35m",
	status: LineStatus.MAINTENANCE,
	enterpriseId: enterpriseB.id,
};

export const productionLineC = {
	id: "productionLineC",
	code: "LIN-003",
	name: "Linha de Corte",
	length_line: "28m",
	status: LineStatus.OPERATING,
	enterpriseId: enterpriseA.id,
};

export const productionLineD = {
	id: "productionLineD",
	code: "LIN-004",
	name: "Linha de Embalagem",
	length_line: "18m",
	status: LineStatus.STOPPED,
	enterpriseId: enterpriseB.id,
};

export const productionLineE = {
	id: "productionLineE",
	code: "LIN-005",
	name: "Linha de Fabricação de Mobiliário",
	length_line: "32m",
	status: LineStatus.OPERATING,
	enterpriseId: enterpriseA.id,
};

export const productionLineF = {
	id: "productionLineF",
	code: "LIN-006",
	name: "Linha de Trocadores de Calor",
	length_line: "26m",
	status: LineStatus.OPERATING,
	enterpriseId: enterpriseB.id,
};