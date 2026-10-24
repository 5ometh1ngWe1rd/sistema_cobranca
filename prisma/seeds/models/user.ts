import { User } from "@prisma/client";

export type NewUser = Pick<User, "email" | "name" | "password">;
export const DEFAULT_PASSWORD = "123";

export const userA: NewUser & { id: string } = {
  id: "userA",
  name: "Administrador",
  email: "administrador@userA.com",
  password: DEFAULT_PASSWORD,
};

export const userB: NewUser & { id: string } = {
  id: "userB",
  name: "Supervisor",
  email: "supervisor@userB.com",
  password: DEFAULT_PASSWORD,
};

export const userC: NewUser & { id: string } = {
  id: "userC",
  name: "Colaborador",
  email: "colaborador@userC.com",
  password: DEFAULT_PASSWORD,
};

export const userD: NewUser & { id: string } = {
  id: "userD",
  name: "AdminB",
  email: "adminB@userD.com",
  password: DEFAULT_PASSWORD,
};

export const userE: NewUser & { id: string } = {
  id: "userE",
  name: "Supervisora de Produção",
  email: "supervisora@userE.com",
  password: DEFAULT_PASSWORD,
};

export const userF: NewUser & { id: string } = {
  id: "userF",
  name: "Operador de Corte",
  email: "operador.corte@userF.com",
  password: DEFAULT_PASSWORD,
};

export const userG: NewUser & { id: string } = {
  id: "userG",
  name: "Operadora de Inspeção",
  email: "operadora.inspecao@userG.com",
  password: DEFAULT_PASSWORD,
};

export const userH: NewUser & { id: string } = {
  id: "userH",
  name: "Operador de Embalagem",
  email: "operador.embalagem@userH.com",
  password: DEFAULT_PASSWORD,
};
