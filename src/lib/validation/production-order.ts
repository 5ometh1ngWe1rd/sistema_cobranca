import { OrderStatus, Priority } from "@prisma/client";
import { z } from "zod";
import SchemaValidator from "./schema-validator";

const findManyProductionOrderSchema = new SchemaValidator(
  z.object({
    clientId: z.string({ message: "enterAValidClientId" }).trim().min(1, { message: "enterAClientId" }).optional(),
    productionLineId: z.string({ message: "enterAValidProductionLineId" }).trim().min(1, { message: "enterAProductionLineId" }).optional(),
    status: z.nativeEnum(OrderStatus, { message: "enterAValidOrderStatus" }).optional(),
    code: z.string({ message: "enterAValidCode" }).trim().min(1, { message: "enterACode" }).optional(),
    search: z.string({ message: "enterAValidSearch" }).trim().optional(),
  })
);

const findUniqueProductionOrderSchema = new SchemaValidator(
  z.object({
    productionOrderId: z.string({ message: "enterAValidProductionOrderId" }).trim().min(1, { message: "enterAProductionOrderId" }),
  })
);

const createProductionOrderSchema = new SchemaValidator(
  z.object({
    quantityPlanned: z.number({ message: "enterAValidQuantityPlanned" }).int({ message: "enterAValidQuantityPlanned" }).min(1, { message: "enterAValidQuantityPlanned" }),
    deliveryDate: z.coerce.date({ message: "enterAValidDeliveryDate" }),
    clientId: z.string({ message: "enterAValidClientId" }).trim().min(1, { message: "enterAClientId" }),
    productionLineId: z.string({ message: "enterAValidProductionLineId" }).trim().min(1, { message: "enterAProductionLineId" }),
    priority: z.nativeEnum(Priority, { message: "enterAValidPriority" }).optional(),
    status: z.nativeEnum(OrderStatus, { message: "enterAValidOrderStatus" }).optional(),
    quantityProduced: z.number({ message: "enterAValidQuantityProduced" }).int({ message: "enterAValidQuantityProduced" }).min(0, { message: "enterAValidQuantityProduced" }).optional(),
    quantityScrapped: z.number({ message: "enterAValidQuantityScrapped" }).int({ message: "enterAValidQuantityScrapped" }).min(0, { message: "enterAValidQuantityScrapped" }).optional(),
  })
);

const updateProductionOrderSchema = new SchemaValidator(
  z.object({
    productionOrderId: z.string({ message: "enterAValidProductionOrderId" }).trim().min(1, { message: "enterAProductionOrderId" }),
    quantityPlanned: z.number({ message: "enterAValidQuantityPlanned" }).int({ message: "enterAValidQuantityPlanned" }).min(1, { message: "enterAValidQuantityPlanned" }).optional(),
    deliveryDate: z.coerce.date({ message: "enterAValidDeliveryDate" }).optional(),
    clientId: z.string({ message: "enterAValidClientId" }).trim().min(1, { message: "enterAClientId" }).optional(),
    productionLineId: z.string({ message: "enterAValidProductionLineId" }).trim().min(1, { message: "enterAProductionLineId" }).optional(),
    priority: z.nativeEnum(Priority, { message: "enterAValidPriority" }).optional(),
    status: z.nativeEnum(OrderStatus, { message: "enterAValidOrderStatus" }).optional(),
    quantityProduced: z.number({ message: "enterAValidQuantityProduced" }).int({ message: "enterAValidQuantityProduced" }).min(0, { message: "enterAValidQuantityProduced" }).optional(),
    quantityScrapped: z.number({ message: "enterAValidQuantityScrapped" }).int({ message: "enterAValidQuantityScrapped" }).min(0, { message: "enterAValidQuantityScrapped" }).optional(),
  })
);

const deleteProductionOrderSchema = findUniqueProductionOrderSchema;

export {
  findManyProductionOrderSchema,
  findUniqueProductionOrderSchema,
  createProductionOrderSchema,
  updateProductionOrderSchema,
  deleteProductionOrderSchema,
};
