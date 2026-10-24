import { Translation } from "@/dictionary/translations/translation.types";
import { MessageError, FieldError } from "@/lib/validation/schema-validator";
import { Language } from "@prisma/client";

export type WithSearch = { search: string };
export type WithLanguage = { language: Language };

export type Optional<Entity> = {
  [Key in keyof Entity]?: Entity[Key];
};

export type FinalState = boolean | null;
export type InitialState = string | null;

export type States = [InitialState, FinalState, MessageError];
export type ActionState = { error?: FieldError | keyof Translation; success?: boolean; bindedData?: any } | null;
