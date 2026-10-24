import { UserSector } from "@prisma/client";

export type FindManyUserSectorParams = {
	userRoleId?: UserSector["userRoleId"];
	sectorId?: UserSector["sectorId"];
};

export type FindUniqueUserSectorParams = {
	userSectorId: UserSector["id"];
};

export type CreateUserSectorParams = {
	userRoleId: UserSector["userRoleId"];
	sectorId: UserSector["sectorId"];
};

export type UpdateUserSectorParams = {
	userSectorId: UserSector["id"];
	userRoleId?: UserSector["userRoleId"];
	sectorId?: UserSector["sectorId"];
};

export type DeleteUserSectorParams = FindUniqueUserSectorParams;