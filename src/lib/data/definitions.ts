import { Language, Prisma } from "@prisma/client";

export type SearchEntity = {
  search?: string;
};

export type LanguageEntity = {
  language: Language;
};

export type PartialEntity<Entity, Keys extends keyof Entity> = {
  [key in Keys]: Entity[key];
};

export type OptionalEntity<Entity> = {
  [Key in keyof Entity]?: Entity[Key];
};

export type QueryParams<Where, SortBy> = {
  limit?: number;
  page?: number;
  sortType?: "asc" | "desc";
  sortBy?: keyof SortBy;
  where?: Where;
};

const taskObsWithTraslation = Prisma.validator<Prisma.TaskObservationDefaultArgs>()({
  include: { operator: { include: { user: true } } },
});
export type TaskObsWithTranslation = Prisma.TaskObservationGetPayload<typeof taskObsWithTraslation>;
