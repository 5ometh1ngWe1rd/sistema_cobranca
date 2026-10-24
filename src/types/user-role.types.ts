import { Role, UserRole } from "@prisma/client";

export type FindManyUserRoleParams = {
	userId?: UserRole["userId"];
	enterpriseId?: UserRole["enterpriseId"];
	role?: Role;
	active?: UserRole["active"];
	blocked?: UserRole["blocked"];
};

export type FindUniqueUserRoleParams = {
	userRoleId: UserRole["id"];
};

export type CreateUserRoleParams = {
	role: Role;
	enterpriseId: UserRole["enterpriseId"];
	userId: UserRole["userId"];
	active?: UserRole["active"];
	blocked?: UserRole["blocked"];
};

export type UpdateUserRoleParams = {
	userRoleId: UserRole["id"];
	role?: Role;
	enterpriseId?: UserRole["enterpriseId"];
	userId?: UserRole["userId"];
	active?: UserRole["active"];
	blocked?: UserRole["blocked"];
};

export type DeleteUserRoleParams = FindUniqueUserRoleParams;