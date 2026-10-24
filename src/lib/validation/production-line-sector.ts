import { z } from "zod";
import SchemaValidator from "./schema-validator";

const findManyProductionLineSectorSchema = new SchemaValidator(
  z.object({
    productionLineId: z.string({ message: "enterAValidProductionLineId" }).trim().min(1, { message: "enterAProductionLineId" }).optional(),
    sectorId: z.string({ message: "enterAValidSectorId" }).trim().min(1, { message: "enterASectorId" }).optional(),
  })
);

const findUniqueProductionLineSectorSchema = new SchemaValidator(
  z.object({
    productionLineSectorId: z.string({ message: "enterAValidProductionLineSectorId" }).trim().min(1, { message: "enterAProductionLineSectorId" }),
  })
);

const createProductionLineSectorSchema = new SchemaValidator(
  z.object({
    productionLineId: z.string({ message: "enterAValidProductionLineId" }).trim().min(1, { message: "enterAProductionLineId" }),
    sectorId: z.string({ message: "enterAValidSectorId" }).trim().min(1, { message: "enterASectorId" }),
    sector_position: z.number({ message: "enterAValidSectorPosition" }).int({ message: "enterAValidSectorPosition" }),
  })
);

const updateProductionLineSectorSchema = new SchemaValidator(
  z.object({
    productionLineSectorId: z.string({ message: "enterAValidProductionLineSectorId" }).trim().min(1, { message: "enterAProductionLineSectorId" }),
    productionLineId: z.string({ message: "enterAValidProductionLineId" }).trim().min(1, { message: "enterAProductionLineId" }).optional(),
    sectorId: z.string({ message: "enterAValidSectorId" }).trim().min(1, { message: "enterASectorId" }).optional(),
    sector_position: z.number({ message: "enterAValidSectorPosition" }).int({ message: "enterAValidSectorPosition" }).optional(),
  })
);

const deleteProductionLineSectorSchema = findUniqueProductionLineSectorSchema;

export {
  findManyProductionLineSectorSchema,
  findUniqueProductionLineSectorSchema,
  createProductionLineSectorSchema,
  updateProductionLineSectorSchema,
  deleteProductionLineSectorSchema,
};
