import { SectorStatus } from "@prisma/client";
import { z } from "zod";
import SchemaValidator from "./schema-validator";

const findManySectorSchema = new SchemaValidator(
  z.object({
    enterpriseId: z.string({ message: "enterAValidEnterpriseId" }).trim().min(1, { message: "enterAnEnterpriseId" }).optional(),
    search: z.string({ message: "enterAValidSearch" }).trim().optional(),
    status: z.nativeEnum(SectorStatus, { message: "enterAValidSectorStatus" }).optional(),
  })
);

const findUniqueSectorSchema = new SchemaValidator(
  z.object({
    sectorId: z.string({ message: "enterAValidSectorId" }).trim().min(1, { message: "enterASectorId" }),
  })
);

const createSectorSchema = new SchemaValidator(
  z.object({
    name: z.string({ message: "Enter a valid name." }).trim().min(1, { message: "Enter a name." }),
    enterpriseId: z.string({ message: "enterAValidEnterpriseId" }).trim().min(1, { message: "enterAnEnterpriseId" }),
    status: z.nativeEnum(SectorStatus, { message: "enterAValidSectorStatus" }).optional(),
    supervisorId: z.string({ message: "enterAValidSupervisorId" }).trim().min(1, { message: "enterASupervisorId" }).optional(),
  })
);

const updateSectorSchema = new SchemaValidator(
  z.object({
    sectorId: z.string({ message: "enterAValidSectorId" }).trim().min(1, { message: "enterASectorId" }),
    name: z.string({ message: "Enter a valid name." }).trim().min(1, { message: "Enter a name." }).optional(),
    enterpriseId: z.string({ message: "enterAValidEnterpriseId" }).trim().min(1, { message: "enterAnEnterpriseId" }).optional(),
    status: z.nativeEnum(SectorStatus, { message: "enterAValidSectorStatus" }).optional(),
    supervisorId: z.string({ message: "enterAValidSupervisorId" }).trim().min(1, { message: "enterASupervisorId" }).optional(),
  })
);

const deleteSectorSchema = findUniqueSectorSchema;

const updateSectorUsersSchema = new SchemaValidator(
  z.object({
    sectorId: z.string({ message: "enterAValidSectorId" }).trim().min(1, { message: "enterASectorId" }),
    userIds: z.array(z.string({ message: "enterAValidUserId" }).trim().min(1, { message: "enterAUserId" })),
  })
);

export {
  createSectorSchema,
  findManySectorSchema,
  findUniqueSectorSchema,
  updateSectorSchema,
  deleteSectorSchema,
  updateSectorUsersSchema,
};
