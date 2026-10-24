import { Client } from "@prisma/client";

export type FindManyClientParams = {
	enterpriseId?: Client["enterpriseId"];
	search?: string;
	active?: Client["active"];
};

export type FindUniqueClientParams = {
	clientId: Client["id"];
};

export type CreateClientParams = {
	name: Client["name"];
	cnpj: Client["cnpj"];
	enterpriseId: Client["enterpriseId"];
	email?: Client["email"];
	active?: Client["active"];
};

export type UpdateClientParams = {
	name?: Client["name"];
	cnpj?: Client["cnpj"];
	enterpriseId?: Client["enterpriseId"];
	email?: Client["email"];
	active?: Client["active"];
};

export type DeleteClientParams = FindUniqueClientParams;