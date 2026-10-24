import { Country, Enterprise } from "@prisma/client";

export type NewEnterprise = Pick<Enterprise, "name" | "cnpj" | "countryCode">;

export const enterpriseA: NewEnterprise & { id: string } = {
  id: "enterpriseA",
  name: "LinhaProd Brasil",
  cnpj: "12.345.678/0001-90",
  countryCode: Country.BR,
};

export const enterpriseB: NewEnterprise & { id: string } = {
  id: "enterpriseB",
  name: "LinhaProd Portugal",
  cnpj: "12.345.678/0001-91",
  countryCode: Country.EN,
};
