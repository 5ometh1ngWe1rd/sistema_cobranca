import SchemaValidator from "./schema-validator";

import { Language } from "@prisma/client";
import { z } from "zod";

export const langSchema = new SchemaValidator(z.nativeEnum(Language, { message: "Required a valid language." }));

export const searchParamSchema = new SchemaValidator(
  z.string({ message: "Required a valid string." }).trim().optional()
);
export const paramSchema = new SchemaValidator(
  z.string({ message: "Required a valid string" }).trim().nonempty({ message: "Required a non-empty string." })
);
