import { LineStatus } from "@prisma/client";
import { z } from "zod";
import SchemaValidator from "./schema-validator";

const findManyProductionLineSchema = new SchemaValidator(
  z.object({
    enterpriseId: z.string({ message: "enterAValidEnterpriseId" }).trim().min(1, { message: "enterAnEnterpriseId" }).optional(),
    search: z.string({ message: "enterAValidSearch" }).trim().optional(),
    status: z.nativeEnum(LineStatus, { message: "enterAValidLineStatus" }).optional(),
    code: z.string({ message: "enterAValidCode" }).trim().min(1, { message: "enterACode" }).optional(),
    active: z.boolean({ message: "enterAValidActiveFlag" }).optional(),
  })
);

const findUniqueProductionLineSchema = new SchemaValidator(
  z.object({
    productionLineId: z.string({ message: "enterAValidProductionLineId" }).trim().min(1, { message: "enterAProductionLineId" }),
  })
);

const createProductionLineSchema = new SchemaValidator(
  z.object({
    name: z.string({ message: "enterAValidName" }).trim().min(1, { message: "enterAName" }),
    length_line: z.string({ message: "enterAValidLengthLine" }).trim().min(1, { message: "enterALengthLine" }),
    enterpriseId: z.string({ message: "enterAValidEnterpriseId" }).trim().min(1, { message: "enterAnEnterpriseId" }),
    status: z.nativeEnum(LineStatus, { message: "enterAValidLineStatus" }).optional(),
    active: z.boolean({ message: "enterAValidActiveFlag" }).optional(),
  })
);

const updateProductionLineSchema = new SchemaValidator(
  z.object({
    productionLineId: z.string({ message: "enterAValidProductionLineId" }).trim().min(1, { message: "enterAProductionLineId" }),
    name: z.string({ message: "enterAValidName" }).trim().min(1, { message: "enterAName" }).optional(),
    length_line: z.string({ message: "enterAValidLengthLine" }).trim().min(1, { message: "enterALengthLine" }).optional(),
    enterpriseId: z.string({ message: "enterAValidEnterpriseId" }).trim().min(1, { message: "enterAnEnterpriseId" }).optional(),
    status: z.nativeEnum(LineStatus, { message: "enterAValidLineStatus" }).optional(),
    active: z.boolean({ message: "enterAValidActiveFlag" }).optional(),
  })
);

const deleteProductionLineSchema = findUniqueProductionLineSchema;

export {
  findManyProductionLineSchema,
  findUniqueProductionLineSchema,
  createProductionLineSchema,
  updateProductionLineSchema,
  deleteProductionLineSchema,
};
