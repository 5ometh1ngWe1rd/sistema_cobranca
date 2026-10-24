import { Translation } from "@/dictionary/translations/translation.types";
import { ApiError } from "next/dist/server/api-utils";

export default class KnownError extends ApiError {
  public message: keyof Translation;

  constructor(statusCode: number, message: keyof Translation) {
    super(statusCode, message);
    this.message = message;
  }
}
