import { Country, Language } from "@prisma/client";
import { z } from "zod";
import SchemaValidator from "./schema-validator";

const findUniqueEnterpriseSchema = new SchemaValidator(
  z.object({
    enterpriseId: z.string({ message: "enterAValidEnterpriseId" }).trim().min(1, { message: "enterAnEnterpriseId" }),
  })
);

const findNewEnterpriseSchema = new SchemaValidator(
  z.object({
    name: z.string({ message: "enterAValidOrgName" }).trim().min(1, { message: "enterAnOrgName" }),
    cnpj: z.string({ message: "enterAValidDocument" }).trim().min(1, { message: "enterADocument" }),
    countryCode: z.nativeEnum(Country, { message: "enterAValidCountry" }),
    imageUrl: z.string({ message: "enterAValidImageUrl" }).trim().url({ message: "enterAValidImageUrl" }).optional(),
  })
);

const createEnterpriseSchema = new SchemaValidator(
  z.object({
    name: z.string({ message: "enterAValidOrgName" }).trim().min(1, { message: "enterAnOrgName" }),
    cnpj: z.string({ message: "enterAValidDocument" }).trim().min(1, { message: "enterADocument" }),
    countryCode: z.nativeEnum(Country, { message: "enterAValidCountry" }),
    imageUrl: z.string({ message: "enterAValidImageUrl" }).trim().url({ message: "enterAValidImageUrl" }).optional(),
    active: z.boolean({ message: "enterAValidActiveFlag" }).optional(),
  })
);

const updateEnterpriseSchema = new SchemaValidator(
  z.object({
    enterpriseId: z.string({ message: "enterAValidEnterpriseId" }).trim().min(1, { message: "enterAnEnterpriseId" }),
    name: z.string({ message: "enterAValidOrgName" }).trim().min(1, { message: "enterAnOrgName" }).optional(),
    cnpj: z.string({ message: "enterAValidDocument" }).trim().min(1, { message: "enterADocument" }).optional(),
    countryCode: z.nativeEnum(Country, { message: "enterAValidCountry" }).optional(),
    imageUrl: z.string({ message: "enterAValidImageUrl" }).trim().url({ message: "enterAValidImageUrl" }).optional(),
    active: z.boolean({ message: "enterAValidActiveFlag" }).optional(),
  })
);

const deleteEnterpriseSchema = findUniqueEnterpriseSchema;

export {
  createEnterpriseSchema,
  updateEnterpriseSchema,
  findUniqueEnterpriseSchema,
  findNewEnterpriseSchema,
  deleteEnterpriseSchema,
};
