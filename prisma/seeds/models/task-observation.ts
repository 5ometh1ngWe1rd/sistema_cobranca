import { operatorRole, operatorRoleB, operatorRoleC, operatorRoleD } from "./user-role";
import { taskA, taskB, taskC, taskD, taskE, taskF, taskG, taskH } from "./task";

export const taskObservationA = {
	id: "taskObservationA",
	description: "Parafuso da lateral precisou ser reapertado durante a montagem.",
	operatorId: operatorRole.id,
	taskId: taskA.id,
};

export const taskObservationB = {
	id: "taskObservationB",
	description: "As peças do primeiro conjunto foram alinhadas antes do aperto final.",
	operatorId: operatorRole.id,
	taskId: taskA.id,
};

export const taskObservationC = {
	id: "taskObservationC",
	description: "Uma medida ficou próxima do limite de tolerância e foi registrada para revisão.",
	operatorId: operatorRole.id,
	taskId: taskB.id,
};

export const taskObservationD = {
	id: "taskObservationD",
	description: "O corte foi concluído sem rebarbas aparentes nas bordas.",
	operatorId: operatorRoleD.id,
	taskId: taskC.id,
};

export const taskObservationE = {
	id: "taskObservationE",
	description: "A amostra inspecionada atende às dimensões especificadas no desenho.",
	operatorId: operatorRoleC.id,
	taskId: taskD.id,
};

export const taskObservationF = {
	id: "taskObservationF",
	description: "Os materiais de embalagem foram separados para o próximo turno.",
	operatorId: operatorRoleB.id,
	taskId: taskE.id,
};

export const taskObservationG = {
	id: "taskObservationG",
	description: "Aguardando retorno do cliente sobre a identificação externa da embalagem.",
	operatorId: operatorRoleB.id,
	taskId: taskF.id,
};

export const taskObservationH = {
	id: "taskObservationH",
	description: "A estrutura montada foi conferida e está pronta para inspeção.",
	operatorId: operatorRole.id,
	taskId: taskG.id,
};

export const taskObservationI = {
	id: "taskObservationI",
	description: "O lote foi liberado após conferência visual e dimensional.",
	operatorId: operatorRole.id,
	taskId: taskH.id,
};

export const taskObservationJ = {
	id: "taskObservationJ",
	description: "Foi necessário ajustar o posicionamento de um componente antes da fixação.",
	operatorId: operatorRole.id,
	taskId: taskA.id,
};

export const taskObservationK = {
	id: "taskObservationK",
	description: "A segunda amostra também foi aprovada, sem necessidade de retrabalho.",
	operatorId: operatorRoleC.id,
	taskId: taskD.id,
};

export const taskObservations = [
	taskObservationA,
	taskObservationB,
	taskObservationC,
	taskObservationD,
	taskObservationE,
	taskObservationF,
	taskObservationG,
	taskObservationH,
	taskObservationI,
	taskObservationJ,
	taskObservationK,
];