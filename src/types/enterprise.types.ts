import { Country, Enterprise } from "@prisma/client";

export type FindUniqueEnterpriseParams = {
	enterpriseId: Enterprise["id"];
};

export type FindNewEnterpriseParams = {
	name: Enterprise["name"];
	cnpj: Enterprise["cnpj"];
	countryCode: Country;
	imageUrl?: Enterprise["imageUrl"];
};

export type CreateEnterpriseParams = {
	name: Enterprise["name"];
	cnpj: Enterprise["cnpj"];
	countryCode: Country;
	imageUrl?: Enterprise["imageUrl"];
	active?: Enterprise["active"];
};

export type UpdateEnterpriseParams = {
	name?: Enterprise["name"];
	cnpj?: Enterprise["cnpj"];
	countryCode?: Country;
	imageUrl?: Enterprise["imageUrl"];
	active?: Enterprise["active"];
};

export type DeleteEnterpriseParams = FindUniqueEnterpriseParams;