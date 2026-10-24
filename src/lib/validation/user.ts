import { Role } from "@prisma/client";
import { z } from "zod";
import SchemaValidator from "./schema-validator";

const findManyUserSchema = new SchemaValidator(
  z.object({
    search: z.string({ message: "enterAValidSearch" }).trim().optional(),
    active: z.boolean({ message: "enterAValidActiveFlag" }).optional(),
  })
);

const findUniqueUserSchema = new SchemaValidator(
  z.object({
    userId: z.string({ message: "enterAValidUserId" }).trim().min(1, { message: "enterAnUserId" }),
  })
);

const createUserSchema = new SchemaValidator(
  z.object({
    name: z.string({ message: "enterAValidName" }).trim().min(1, { message: "enterAName" }),
    email: z
      .string({ message: "enterAValidEmail" })
      .trim()
      .min(1, { message: "enterAnEmail" })
      .email({ message: "enterAValidEmail" }),
    password: z.string({ message: "enterAValidPassword" }).trim().min(1, { message: "enterAPassword" }),
    isEmailVerified: z.boolean({ message: "enterAValidFlag" }).optional(),
    active: z.boolean({ message: "enterAValidActiveFlag" }).optional(),
    role: z.nativeEnum(Role, { message: "enterAValidRole" }).optional(),
  })
);

const updateUserSchema = new SchemaValidator(
  z.object({
    userId: z.string({ message: "enterAValidUserId" }).trim().min(1, { message: "enterAnUserId" }),
    name: z.string({ message: "enterAValidName" }).trim().min(1, { message: "enterAName" }).optional(),
    email: z
      .string({ message: "enterAValidEmail" })
      .trim()
      .min(1, { message: "enterAnEmail" })
      .email({ message: "enterAValidEmail" })
      .optional(),
    password: z.string({ message: "enterAValidPassword" }).trim().min(1, { message: "enterAPassword" }).optional(),
    isEmailVerified: z.boolean({ message: "enterAValidFlag" }).optional(),
    active: z.boolean({ message: "enterAValidActiveFlag" }).optional(),
  })
);

const deleteUserSchema = findUniqueUserSchema;

const updateUserRolesSchema = new SchemaValidator(
  z.object({
    userId: z.string({ message: "enterAValidUserId" }).trim().min(1, { message: "enterAnUserId" }),
    roles: z.array(z.nativeEnum(Role, { message: "enterAValidRole" })),
  })
);

const updateUserSectorsSchema = new SchemaValidator(
  z.object({
    userId: z.string({ message: "enterAValidUserId" }).trim().min(1, { message: "enterAnUserId" }),
    sectorIds: z.array(z.string({ message: "enterAValidSectorId" }).trim().min(1, { message: "enterASector" })),
  })
);

const filterUserSchema = new SchemaValidator(z.object({ role: z.nativeEnum(Role, { message: "enterAValidRole" }) }));

const deleteUserRoleSchema = new SchemaValidator(
  z.object({
    userId: z.string({ message: "enterAValidUserId" }).trim().min(1, { message: "enterAnUserId" }),
  })
);

export {
  createUserSchema,
  findManyUserSchema,
  findUniqueUserSchema,
  updateUserSchema,
  deleteUserSchema,
  filterUserSchema,
  updateUserSectorsSchema,
  deleteUserRoleSchema,
  updateUserRolesSchema,
};
