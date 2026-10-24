import { z } from "zod";
import SchemaValidator from "./schema-validator";

const findManyUserSectorSchema = new SchemaValidator(
  z.object({
    userRoleId: z.string({ message: "enterAValidUserRoleId" }).trim().min(1, { message: "enterAUserRoleId" }).optional(),
    sectorId: z.string({ message: "enterAValidSectorId" }).trim().min(1, { message: "enterASectorId" }).optional(),
  })
);

const findUniqueUserSectorSchema = new SchemaValidator(
  z.object({
    userSectorId: z.string({ message: "enterAValidUserSectorId" }).trim().min(1, { message: "enterAUserSectorId" }),
  })
);

const createUserSectorSchema = new SchemaValidator(
  z.object({
    userRoleId: z.string({ message: "enterAValidUserRoleId" }).trim().min(1, { message: "enterAUserRoleId" }),
    sectorId: z.string({ message: "enterAValidSectorId" }).trim().min(1, { message: "enterASectorId" }),
  })
);

const updateUserSectorSchema = new SchemaValidator(
  z.object({
    userSectorId: z.string({ message: "enterAValidUserSectorId" }).trim().min(1, { message: "enterAUserSectorId" }),
    userRoleId: z.string({ message: "enterAValidUserRoleId" }).trim().min(1, { message: "enterAUserRoleId" }).optional(),
    sectorId: z.string({ message: "enterAValidSectorId" }).trim().min(1, { message: "enterASectorId" }).optional(),
  })
);

const deleteUserSectorSchema = findUniqueUserSectorSchema;

export {
  findManyUserSectorSchema,
  findUniqueUserSectorSchema,
  createUserSectorSchema,
  updateUserSectorSchema,
  deleteUserSectorSchema,
};
