import { OrderStatus, Priority } from "@prisma/client";
import { clientA, clientB, clientC, clientD, clientE } from "./client";
import { productionLineA, productionLineB, productionLineC, productionLineD, productionLineE, productionLineF } from "./production-line";

export const productionOrderA = {
	id: "productionOrderA",
	code: "OP-2026-001",
	priority: Priority.HIGH,
	quantityPlanned: 100,
	quantityProduced: 35,
	quantityScrapped: 2,
	deliveryDate: new Date("2026-10-15T00:00:00.000Z"),
	status: OrderStatus.IN_PRODUCTION,
	clientId: clientA.id,
	productionLineId: productionLineA.id,
};

export const productionOrderB = {
	id: "productionOrderB",
	code: "OP-2026-002",
	priority: Priority.LOW,
	quantityPlanned: 250,
	deliveryDate: new Date("2026-11-01T00:00:00.000Z"),
	status: OrderStatus.PLANNED,
	clientId: clientB.id,
	productionLineId: productionLineB.id,
};

export const productionOrderC = {
	id: "productionOrderC",
	code: "OP-2026-003",
	priority: Priority.MEDIUM,
	quantityPlanned: 60,
	quantityProduced: 60,
	quantityScrapped: 1,
	deliveryDate: new Date("2026-10-20T00:00:00.000Z"),
	status: OrderStatus.COMPLETED,
	clientId: clientA.id,
	productionLineId: productionLineC.id,
};

export const productionOrderD = {
	id: "productionOrderD",
	code: "OP-2026-004",
	priority: Priority.LOW,
	quantityPlanned: 480,
	quantityProduced: 120,
	quantityScrapped: 8,
	deliveryDate: new Date("2026-11-20T00:00:00.000Z"),
	status: OrderStatus.PAUSED,
	clientId: clientB.id,
	productionLineId: productionLineD.id,
};

export const productionOrderE = {
	id: "productionOrderE",
	code: "OP-2026-005",
	priority: Priority.NO_PRIORITY,
	quantityPlanned: 90,
	quantityProduced: 24,
	quantityScrapped: 1,
	deliveryDate: new Date("2026-11-25T00:00:00.000Z"),
	status: OrderStatus.IN_PRODUCTION,
	clientId: clientC.id,
	productionLineId: productionLineC.id,
};

export const productionOrderF = {
	id: "productionOrderF",
	code: "OP-2026-006",
	priority: Priority.HIGH,
	quantityPlanned: 180,
	deliveryDate: new Date("2026-12-05T00:00:00.000Z"),
	status: OrderStatus.PLANNED,
	clientId: clientD.id,
	productionLineId: productionLineE.id,
};

export const productionOrderG = {
	id: "productionOrderG",
	code: "OP-2026-007",
	priority: Priority.MEDIUM,
	quantityPlanned: 45,
	quantityProduced: 12,
	quantityScrapped: 2,
	deliveryDate: new Date("2026-12-12T00:00:00.000Z"),
	status: OrderStatus.IN_PRODUCTION,
	clientId: clientE.id,
	productionLineId: productionLineF.id,
};