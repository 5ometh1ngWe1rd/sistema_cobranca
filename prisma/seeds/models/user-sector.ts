import {
	operatorRole,
	operatorRoleB,
	operatorRoleC,
	operatorRoleD,
	supervisorRole,
	supervisorRoleB,
} from "./user-role";
import { sectorA, sectorB, sectorC } from "./sector";

export const userSectorA = {
	id: "userSectorA",
	userRoleId: supervisorRole.id,
	sectorId: sectorA.id,
};

export const userSectorB = {
	id: "userSectorB",
	userRoleId: operatorRole.id,
	sectorId: sectorA.id,
};

export const userSectorC = {
	id: "userSectorC",
	userRoleId: operatorRole.id,
	sectorId: sectorB.id,
};

export const userSectorD = {
	id: "userSectorD",
	userRoleId: supervisorRoleB.id,
	sectorId: sectorC.id,
};

export const userSectorE = {
	id: "userSectorE",
	userRoleId: operatorRoleB.id,
	sectorId: sectorC.id,
};

export const userSectorF = {
	id: "userSectorF",
	userRoleId: operatorRoleC.id,
	sectorId: sectorB.id,
};

export const userSectorG = {
	id: "userSectorG",
	userRoleId: operatorRoleD.id,
	sectorId: sectorA.id,
};