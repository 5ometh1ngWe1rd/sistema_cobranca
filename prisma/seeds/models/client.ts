import { enterpriseA, enterpriseB } from "./enterprise";

export const clientA = {
	id: "clientA",
	name: "Cliente Alpha",
	cnpj: "98.765.432/0001-10",
	email: "contato@alpha.example",
	enterpriseId: enterpriseA.id,
};

export const clientB = {
	id: "clientB",
	name: "Cliente Beta",
	cnpj: "98.765.432/0001-11",
	email: "compras@beta.example",
	enterpriseId: enterpriseB.id,
};

export const clientC = {
	id: "clientC",
	name: "Metalúrgica Aurora",
	cnpj: "98.765.432/0001-12",
	email: "compras@aurora.example",
	enterpriseId: enterpriseA.id,
};

export const clientD = {
	id: "clientD",
	name: "Móveis Horizonte",
	cnpj: "98.765.432/0001-13",
	email: "producao@horizonte.example",
	enterpriseId: enterpriseA.id,
};

export const clientE = {
	id: "clientE",
	name: "Equipamentos Térmicos Atlântico",
	cnpj: "98.765.432/0001-14",
	email: "pedidos@atlantico.example",
	enterpriseId: enterpriseB.id,
};