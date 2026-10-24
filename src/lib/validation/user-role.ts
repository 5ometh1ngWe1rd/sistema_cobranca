import { Role } from "@prisma/client";
import { z } from "zod";
import SchemaValidator from "./schema-validator";

const findManyUserRoleSchema = new SchemaValidator(
  z.object({
    userId: z.string({ message: "enterAValidUserId" }).trim().min(1, { message: "enterAnUserId" }).optional(),
    enterpriseId: z.string({ message: "enterAValidEnterpriseId" }).trim().min(1, { message: "enterAnEnterpriseId" }).optional(),
    role: z.nativeEnum(Role, { message: "enterAValidRole" }).optional(),
    active: z.boolean({ message: "enterAValidActiveFlag" }).optional(),
    blocked: z.boolean({ message: "enterAValidBlockedFlag" }).optional(),
  })
);

const findUniqueUserRoleSchema = new SchemaValidator(
  z.object({
    userRoleId: z.string({ message: "enterAValidUserRoleId" }).trim().min(1, { message: "enterAUserRoleId" }),
  })
);

const createUserRoleSchema = new SchemaValidator(
  z.object({
    role: z.nativeEnum(Role, { message: "enterAValidRole" }),
    enterpriseId: z.string({ message: "enterAValidEnterpriseId" }).trim().min(1, { message: "enterAnEnterpriseId" }),
    userId: z.string({ message: "enterAValidUserId" }).trim().min(1, { message: "enterAnUserId" }),
    active: z.boolean({ message: "enterAValidActiveFlag" }).optional(),
    blocked: z.boolean({ message: "enterAValidBlockedFlag" }).optional(),
  })
);

const updateUserRoleSchema = new SchemaValidator(
  z.object({
    userRoleId: z.string({ message: "enterAValidUserRoleId" }).trim().min(1, { message: "enterAUserRoleId" }),
    role: z.nativeEnum(Role, { message: "enterAValidRole" }).optional(),
    enterpriseId: z.string({ message: "enterAValidEnterpriseId" }).trim().min(1, { message: "enterAnEnterpriseId" }).optional(),
    userId: z.string({ message: "enterAValidUserId" }).trim().min(1, { message: "enterAnUserId" }).optional(),
    active: z.boolean({ message: "enterAValidActiveFlag" }).optional(),
    blocked: z.boolean({ message: "enterAValidBlockedFlag" }).optional(),
  })
);

const deleteUserRoleSchema = findUniqueUserRoleSchema;

export {
  findManyUserRoleSchema,
  findUniqueUserRoleSchema,
  createUserRoleSchema,
  updateUserRoleSchema,
  deleteUserRoleSchema,
};
