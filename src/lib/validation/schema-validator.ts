import { Translation } from "@/dictionary/translations/translation.types";
import { ApiError } from "next/dist/server/api-utils";
import { z, ZodError } from "zod";

export default class SchemaValidator<T> {
  readonly schema;

  constructor(schema: z.Schema<T>) {
    this.schema = schema;
  }

  public async extractData(data: unknown) {
    const dataExtracted = await this.schema.safeParseAsync(data);

    if (dataExtracted.error) throw new ApiError(400, dataExtracted.error.message);
    return dataExtracted.data as T;
  }

  public async extractFormData(data: unknown) {
    const dataExtracted = await this.schema.safeParseAsync(data);

    if (dataExtracted.error) throw new ZodFieldError(dataExtracted.error);
    return dataExtracted.data as T;
  }
}

export type FieldError = Record<string, string | string[] | undefined>;
export type MessageError = keyof Translation | null;

export class ZodFieldError {
  private error: ZodError;

  constructor(error: ZodError) {
    this.error = error;
  }

  public getError(): FieldError {
    return this.error.flatten().fieldErrors;
  }
}
