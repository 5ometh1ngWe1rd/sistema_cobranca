"use server";

import {
  FindNewEnterpriseParams,
  FindUniqueEnterpriseParams,
} from "@/types/enterprise.types";
import { Enterprise } from "@prisma/client";

import prisma from "../prisma/prisma";

export async function findUniqueEnterprise(params: FindUniqueEnterpriseParams): Promise<Enterprise | null> {
  const { enterpriseId } = params;

  return prisma.enterprise.findUnique({ where: { id: enterpriseId } });
}

export async function findNewEnterprise(params: FindNewEnterpriseParams): Promise<Enterprise | null> {
  const { name, cnpj } = params;

  return prisma.enterprise.findFirst({ where: { name, cnpj } });
}