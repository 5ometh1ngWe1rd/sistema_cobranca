import { Sector, SectorStatus } from "@prisma/client";

export type FindManySectorParams = {
	enterpriseId?: Sector["enterpriseId"];
	search?: string;
	status?: SectorStatus;
};

export type FindUniqueSectorParams = {
	sectorId: Sector["id"];
};

export type CreateSectorParams = {
	name: Sector["name"];
	enterpriseId: Sector["enterpriseId"];
	status?: SectorStatus;
	supervisorId?: Sector["supervisorId"];
};

export type UpdateSectorParams = {
	name?: Sector["name"];
	enterpriseId?: Sector["enterpriseId"];
	status?: SectorStatus;
	supervisorId?: Sector["supervisorId"];
};

export type DeleteSectorParams = FindUniqueSectorParams;