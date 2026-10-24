import { Priority, TaskStatusType } from "@prisma/client";
import { operatorRole, operatorRoleB, operatorRoleC, operatorRoleD, supervisorRole, supervisorRoleB } from "./user-role";
import { productionOrderA, productionOrderB, productionOrderC, productionOrderD } from "./production-order";
import { sectorA, sectorB, sectorC } from "./sector";

export const taskA = {
	id: "taskA",
	code: "T-2026-001",
	name: "Montar conjunto principal",
	description: "Montar e fixar o conjunto principal conforme a ordem de producao.",
	priority: Priority.HIGH,
	status: TaskStatusType.IN_PROGRESS,
	stepOrder: 1,
	deadline: new Date("2026-10-05T00:00:00.000Z"),
	operatorId: operatorRole.id,
	assignerId: supervisorRole.id,
	sectorId: sectorA.id,
	productionOrderId: productionOrderA.id,
};

export const taskB = {
	id: "taskB",
	code: "T-2026-002",
	name: "Inspecionar medidas",
	description: "Conferir as medidas criticas antes da liberacao da peca.",
	priority: Priority.HIGH,
	status: TaskStatusType.PENDING,
	stepOrder: 2,
	deadline: new Date("2026-10-07T00:00:00.000Z"),
	operatorId: operatorRole.id,
	assignerId: supervisorRole.id,
	sectorId: sectorB.id,
	productionOrderId: productionOrderA.id,
};

export const taskC = {
	id: "taskC",
	code: "T-2026-003",
	name: "Cortar chapas de aço",
	description: "Cortar as chapas conforme as dimensões especificadas na ordem.",
	priority: Priority.MEDIUM,
	status: TaskStatusType.COMPLETED,
	stepOrder: 1,
	deadline: new Date("2026-10-10T00:00:00.000Z"),
	startedAt: new Date("2026-10-06T08:00:00.000Z"),
	completedAt: new Date("2026-10-07T16:30:00.000Z"),
	operatorId: operatorRoleD.id,
	assignerId: supervisorRole.id,
	sectorId: sectorA.id,
	productionOrderId: productionOrderC.id,
};

export const taskD = {
	id: "taskD",
	code: "T-2026-004",
	name: "Inspecionar lote cortado",
	description: "Verificar dimensões e acabamento das peças cortadas.",
	priority: Priority.MEDIUM,
	status: TaskStatusType.APPROVED,
	stepOrder: 2,
	deadline: new Date("2026-10-12T00:00:00.000Z"),
	startedAt: new Date("2026-10-07T08:00:00.000Z"),
	completedAt: new Date("2026-10-08T12:00:00.000Z"),
	approved: true,
	approvedBy: supervisorRole.id,
	operatorId: operatorRoleC.id,
	assignerId: supervisorRole.id,
	sectorId: sectorB.id,
	productionOrderId: productionOrderC.id,
};

export const taskE = {
	id: "taskE",
	code: "T-2026-005",
	name: "Preparar embalagem",
	description: "Separar materiais e preparar embalagens para o lote.",
	priority: Priority.LOW,
	status: TaskStatusType.NOT_STARTED,
	stepOrder: 1,
	deadline: new Date("2026-11-10T00:00:00.000Z"),
	operatorId: operatorRoleB.id,
	assignerId: supervisorRoleB.id,
	sectorId: sectorC.id,
	productionOrderId: productionOrderD.id,
};

export const taskF = {
	id: "taskF",
	code: "T-2026-006",
	name: "Confirmar especificação da embalagem",
	description: "Aguardar confirmação do padrão de embalagem antes de iniciar o lote.",
	priority: Priority.LOW,
	status: TaskStatusType.BLOCKED,
	stepOrder: 2,
	deadline: new Date("2026-11-12T00:00:00.000Z"),
	operatorId: operatorRoleB.id,
	assignerId: supervisorRoleB.id,
	sectorId: sectorC.id,
	productionOrderId: productionOrderB.id,
};

export const taskG = {
	id: "taskG",
	code: "T-2026-007",
	name: "Montar estrutura do lote",
	description: "Montar as estruturas e conferir o encaixe dos componentes.",
	priority: Priority.MEDIUM,
	status: TaskStatusType.COMPLETED,
	stepOrder: 3,
	deadline: new Date("2026-10-15T00:00:00.000Z"),
	startedAt: new Date("2026-10-09T08:00:00.000Z"),
	completedAt: new Date("2026-10-10T15:00:00.000Z"),
	operatorId: operatorRole.id,
	assignerId: supervisorRole.id,
	sectorId: sectorA.id,
	productionOrderId: productionOrderC.id,
};

export const taskH = {
	id: "taskH",
	code: "T-2026-008",
	name: "Liberar inspeção final",
	description: "Executar a conferência final e registrar a liberação do lote.",
	priority: Priority.MEDIUM,
	status: TaskStatusType.APPROVED,
	stepOrder: 3,
	deadline: new Date("2026-10-16T00:00:00.000Z"),
	startedAt: new Date("2026-10-10T08:00:00.000Z"),
	completedAt: new Date("2026-10-11T11:30:00.000Z"),
	approved: true,
	approvedBy: supervisorRole.id,
	operatorId: operatorRole.id,
	assignerId: supervisorRole.id,
	sectorId: sectorB.id,
	productionOrderId: productionOrderC.id,
};