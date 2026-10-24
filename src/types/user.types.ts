import { User } from "@prisma/client";

export type FindManyUserParams = {
	search?: string;
	active?: User["active"];
};

export type FindUniqueUserParams = {
	userId: User["id"];
};

export type CreateUserParams = {
	name: User["name"];
	email: User["email"];
	password: User["password"];
	isEmailVerified?: User["isEmailVerified"];
	active?: User["active"];
};

export type UpdateUserParams = {
	userId: User["id"];
	name?: User["name"];
	email?: User["email"];
	password?: User["password"];
	isEmailVerified?: User["isEmailVerified"];
	active?: User["active"];
};

export type DeleteUserParams = FindUniqueUserParams;