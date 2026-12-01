"use server";

import { BusinessTaskStatus, DemandStatus, EventStatus } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getServerAuthSession } from "@/lib/auth/options";
import prisma from "@/lib/prisma/prisma";

const optionalText = z.preprocess(
  (value) => (typeof value === "string" && value.trim() === "" ? undefined : value),
  z.string().trim().max(256).optional()
);

const optionalDescription = z.preprocess(
  (value) => (typeof value === "string" && value.trim() === "" ? undefined : value),
  z.string().trim().max(10000).optional()
);

const optionalId = z.preprocess(
  (value) => (typeof value === "string" && value.trim() === "" ? undefined : value),
  z.string().trim().min(1).optional()
);

const optionalDate = z.preprocess((value) => {
  if (typeof value !== "string" || value.trim() === "") return undefined;
  return value;
}, z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional()).transform((value) => {
  if (!value) return undefined;
  const date = new Date(`${value}T00:00:00.000Z`);
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== value) {
    throw new Error("Data inválida.");
  }
  date.setUTCHours(23, 59, 59, 999);
  return date;
});

const utcDateTime = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/)
  .refine((value) => {
    const date = new Date(`${value}:00.000Z`);
    return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 16) === value;
  }, "Data e horário inválidos.")
  .transform((value) => new Date(`${value}:00.000Z`));

const languageSchema = z.enum(["ptBr", "enUs"]);

export async function createDemand(formData: FormData) {
  const language = languageSchema.parse(formData.get("lang"));
  const parsed = z
    .object({
      title: z.string().trim().min(1).max(256),
      description: z.string().trim().min(1),
      priority: z.enum(["HIGH", "MEDIUM", "LOW", "NO_PRIORITY"]),
      dueDate: optionalDate,
      assigneeId: optionalId,
    })
    .parse({
      title: formData.get("title"),
      description: formData.get("description"),
      priority: formData.get("priority"),
      dueDate: formData.get("dueDate"),
      assigneeId: formData.get("assigneeId"),
    });

  const context = await getActionContext(language);
  await validateAssignee(parsed.assigneeId, context.enterpriseId);

  await prisma.demand.create({
    data: {
      ...parsed,
      enterpriseId: context.enterpriseId,
      createdById: context.userRoleId,
    },
  });

  revalidateManagementPages(language);
}

export async function updateDemandStatus(formData: FormData) {
  const language = languageSchema.parse(formData.get("lang"));
  const parsed = z
    .object({
      demandId: z.string().min(1),
      status: z.nativeEnum(DemandStatus),
    })
    .parse({
      demandId: formData.get("demandId"),
      status: formData.get("status"),
    });
  const context = await getActionContext(language);

  if (parsed.status === DemandStatus.COMPLETED) {
    const incompleteTasks = await prisma.businessTask.count({
      where: {
        demandId: parsed.demandId,
        enterpriseId: context.enterpriseId,
        status: { not: BusinessTaskStatus.DONE },
      },
    });
    if (incompleteTasks > 0) {
      throw new Error("Conclua todas as tarefas da demanda antes de marcá-la como concluída.");
    }
  }

  const result = await prisma.demand.updateMany({
    where: { id: parsed.demandId, enterpriseId: context.enterpriseId },
    data: { status: parsed.status },
  });
  if (result.count !== 1) throw new Error("A demanda não foi encontrada nesta empresa.");

  revalidateManagementPages(language);
}

export async function createBusinessTask(formData: FormData) {
  const language = languageSchema.parse(formData.get("lang"));
  const parsed = z
    .object({
      title: z.string().trim().min(1).max(256),
      description: optionalDescription,
      dueDate: optionalDate,
      demandId: z.string().min(1),
      assigneeId: optionalId,
    })
    .parse({
      title: formData.get("title"),
      description: formData.get("description"),
      dueDate: formData.get("dueDate"),
      demandId: formData.get("demandId"),
      assigneeId: formData.get("assigneeId"),
    });
  const context = await getActionContext(language);

  const demand = await prisma.demand.findFirst({
    where: {
      id: parsed.demandId,
      enterpriseId: context.enterpriseId,
      status: { notIn: [DemandStatus.COMPLETED, DemandStatus.CANCELLED] },
    },
    select: { id: true },
  });
  if (!demand) throw new Error("A demanda não foi encontrada nesta empresa.");
  await validateAssignee(parsed.assigneeId, context.enterpriseId);

  await prisma.businessTask.create({
    data: {
      ...parsed,
      enterpriseId: context.enterpriseId,
      createdById: context.userRoleId,
    },
  });

  revalidateManagementPages(language);
}

export async function updateBusinessTaskStatus(formData: FormData) {
  const language = languageSchema.parse(formData.get("lang"));
  const parsed = z
    .object({
      taskId: z.string().min(1),
      status: z.nativeEnum(BusinessTaskStatus),
    })
    .parse({
      taskId: formData.get("taskId"),
      status: formData.get("status"),
    });
  const context = await getActionContext(language);

  const result = await prisma.businessTask.updateMany({
    where: { id: parsed.taskId, enterpriseId: context.enterpriseId },
    data: {
      status: parsed.status,
      completedAt: parsed.status === BusinessTaskStatus.DONE ? new Date() : null,
    },
  });
  if (result.count !== 1) throw new Error("A tarefa não foi encontrada nesta empresa.");

  revalidateManagementPages(language);
}

export async function createCalendarEvent(formData: FormData) {
  const language = languageSchema.parse(formData.get("lang"));
  const parsed = z
    .object({
      title: z.string().trim().min(1).max(256),
      description: optionalDescription,
      location: optionalText,
      startsAt: utcDateTime,
      endsAt: utcDateTime,
      demandId: optionalId,
      assigneeId: optionalId,
    })
    .refine((event) => event.endsAt > event.startsAt, {
      message: "O horário de término precisa ser posterior ao início.",
      path: ["endsAt"],
    })
    .parse({
      title: formData.get("title"),
      description: formData.get("description"),
      location: formData.get("location"),
      startsAt: formData.get("startsAt"),
      endsAt: formData.get("endsAt"),
      demandId: formData.get("demandId"),
      assigneeId: formData.get("assigneeId"),
    });
  const context = await getActionContext(language);

  if (parsed.demandId) {
    const demand = await prisma.demand.findFirst({
      where: { id: parsed.demandId, enterpriseId: context.enterpriseId },
      select: { id: true },
    });
    if (!demand) throw new Error("A demanda relacionada não foi encontrada nesta empresa.");
  }
  await validateAssignee(parsed.assigneeId, context.enterpriseId);

  await prisma.calendarEvent.create({
    data: {
      ...parsed,
      enterpriseId: context.enterpriseId,
      createdById: context.userRoleId,
    },
  });

  revalidateManagementPages(language);
}

export async function cancelCalendarEvent(formData: FormData) {
  const language = languageSchema.parse(formData.get("lang"));
  const eventId = z.string().min(1).parse(formData.get("eventId"));
  const context = await getActionContext(language);

  const result = await prisma.calendarEvent.updateMany({
    where: { id: eventId, enterpriseId: context.enterpriseId },
    data: { status: EventStatus.CANCELLED },
  });
  if (result.count !== 1) throw new Error("O compromisso não foi encontrado nesta empresa.");

  revalidateManagementPages(language);
}

async function getActionContext(language: "ptBr" | "enUs") {
  const session = await getServerAuthSession(language);
  const userRole = await prisma.userRole.findFirst({
    where: {
      userId: session.user.id,
      enterpriseId: session.currentOrgId,
      active: true,
      blocked: false,
      user: { active: true },
    },
    select: { id: true },
  });
  if (!userRole) throw new Error("Usuário sem vínculo ativo com a empresa atual.");

  return { enterpriseId: session.currentOrgId, userRoleId: userRole.id };
}

async function validateAssignee(assigneeId: string | undefined, enterpriseId: string) {
  if (!assigneeId) return;

  const assignee = await prisma.userRole.findFirst({
    where: {
      id: assigneeId,
      enterpriseId,
      active: true,
      blocked: false,
      user: { active: true },
    },
    select: { id: true },
  });
  if (!assignee) throw new Error("O responsável selecionado não pertence à empresa atual.");
}

function revalidateManagementPages(language: "ptBr" | "enUs") {
  const basePath = `/${language}/system/dashboard`;
  revalidatePath(basePath);
  revalidatePath(`${basePath}/demands`);
  revalidatePath(`${basePath}/tasks`);
  revalidatePath(`${basePath}/calendar`);
}
