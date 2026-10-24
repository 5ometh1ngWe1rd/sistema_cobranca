import { UserRole } from "@prisma/client";
import { userA, userB, userC, userD, userE, userF, userG, userH } from "./user";
import { enterpriseA, enterpriseB } from "./enterprise";

export type NewUserRole = Pick<UserRole, "role" | "enterpriseId" | "userId">;

export const adminRole: NewUserRole & { id: string } = {
  id: "userRoleA",
  role: "ADMIN",
  enterpriseId: enterpriseA.id,
  userId: userA.id,
};

export const supervisorRole: NewUserRole & { id: string } = {
  id: "userRoleB",
  role: "SUPERVISOR",
  enterpriseId: enterpriseA.id,
  userId: userB.id,
};

export const operatorRole: NewUserRole & { id: string } = {
  id: "userRoleC",
  role: "OPERATOR",
  enterpriseId: enterpriseA.id,
  userId: userC.id,
};

export const adminRoleB: NewUserRole & { id: string } = {
  id: "userRoleD",
  role: "ADMIN",
  enterpriseId: enterpriseB.id,
  userId: userD.id,
};

export const supervisorRoleB: NewUserRole & { id: string } = {
  id: "userRoleE",
  role: "SUPERVISOR",
  enterpriseId: enterpriseB.id,
  userId: userE.id,
};

export const operatorRoleB: NewUserRole & { id: string } = {
  id: "userRoleF",
  role: "OPERATOR",
  enterpriseId: enterpriseB.id,
  userId: userF.id,
};

export const operatorRoleC: NewUserRole & { id: string } = {
  id: "userRoleG",
  role: "OPERATOR",
  enterpriseId: enterpriseA.id,
  userId: userG.id,
};

export const operatorRoleD: NewUserRole & { id: string } = {
  id: "userRoleH",
  role: "OPERATOR",
  enterpriseId: enterpriseA.id,
  userId: userH.id,
};