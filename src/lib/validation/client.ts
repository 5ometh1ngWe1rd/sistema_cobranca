import { z } from "zod";
import SchemaValidator from "./schema-validator";

const findManyClientSchema = new SchemaValidator(
  z.object({
    enterpriseId: z.string({ message: "enterAValidEnterpriseId" }).trim().min(1, { message: "enterAnEnterpriseId" }).optional(),
    search: z.string({ message: "enterAValidSearch" }).trim().optional(),
    active: z.boolean({ message: "enterAValidActiveFlag" }).optional(),
  })
);

const findUniqueClientSchema = new SchemaValidator(
  z.object({
    clientId: z.string({ message: "enterAValidClientId" }).trim().min(1, { message: "enterAClientId" }),
  })
);

const createClientSchema = new SchemaValidator(
  z.object({
    name: z.string({ message: "enterAValidName" }).trim().min(1, { message: "enterAName" }),
    cnpj: z.string({ message: "enterAValidDocument" }).trim().min(1, { message: "enterADocument" }),
    enterpriseId: z.string({ message: "enterAValidEnterpriseId" }).trim().min(1, { message: "enterAnEnterpriseId" }),
    email: z.string({ message: "enterAValidEmail" }).trim().email({ message: "enterAValidEmail" }).optional(),
    active: z.boolean({ message: "enterAValidActiveFlag" }).optional(),
  })
);

const updateClientSchema = new SchemaValidator(
  z.object({
    clientId: z.string({ message: "enterAValidClientId" }).trim().min(1, { message: "enterAClientId" }),
    name: z.string({ message: "enterAValidName" }).trim().min(1, { message: "enterAName" }).optional(),
    cnpj: z.string({ message: "enterAValidDocument" }).trim().min(1, { message: "enterADocument" }).optional(),
    enterpriseId: z.string({ message: "enterAValidEnterpriseId" }).trim().min(1, { message: "enterAnEnterpriseId" }).optional(),
    email: z.string({ message: "enterAValidEmail" }).trim().email({ message: "enterAValidEmail" }).optional(),
    active: z.boolean({ message: "enterAValidActiveFlag" }).optional(),
  })
);

const deleteClientSchema = findUniqueClientSchema;

export {
  findManyClientSchema,
  findUniqueClientSchema,
  createClientSchema,
  updateClientSchema,
  deleteClientSchema,
};
