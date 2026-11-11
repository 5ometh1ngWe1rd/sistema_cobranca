import { BusinessTaskStatus, DemandStatus, EventStatus, Priority, Role } from "@prisma/client";

export function formatManagementDate(value: Date, language: string) {
  return new Intl.DateTimeFormat(language === "enUs" ? "en-US" : "pt-BR", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(value);
}

export function formatManagementDateTime(value: Date, language: string) {
  return new Intl.DateTimeFormat(language === "enUs" ? "en-US" : "pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(value);
}

export function getDemandStatusLabel(status: DemandStatus, language: string) {
  const labels =
    language === "enUs"
      ? {
          OPEN: "Open",
          IN_PROGRESS: "In progress",
          WAITING: "Waiting",
          COMPLETED: "Completed",
          CANCELLED: "Cancelled",
        }
      : {
          OPEN: "Aberta",
          IN_PROGRESS: "Em andamento",
          WAITING: "Aguardando",
          COMPLETED: "Concluída",
          CANCELLED: "Cancelada",
        };
  return labels[status];
}

export function getBusinessTaskStatusLabel(status: BusinessTaskStatus, language: string) {
  const labels =
    language === "enUs"
      ? { TODO: "To do", IN_PROGRESS: "In progress", DONE: "Completed" }
      : { TODO: "A fazer", IN_PROGRESS: "Em andamento", DONE: "Concluída" };
  return labels[status];
}

export function getEventStatusLabel(status: EventStatus, language: string) {
  return language === "enUs"
    ? status === EventStatus.SCHEDULED
      ? "Scheduled"
      : "Cancelled"
    : status === EventStatus.SCHEDULED
      ? "Agendado"
      : "Cancelado";
}

export function getPriorityLabel(priority: Priority, language: string) {
  const labels =
    language === "enUs"
      ? { HIGH: "High", MEDIUM: "Medium", LOW: "Low", NO_PRIORITY: "No priority" }
      : { HIGH: "Alta", MEDIUM: "Média", LOW: "Baixa", NO_PRIORITY: "Sem prioridade" };
  return labels[priority];
}

export function getRoleLabel(role: Role, language: string) {
  const labels =
    language === "enUs"
      ? { ADMIN: "Admin", SUPERVISOR: "Supervisor", OPERATOR: "Operator" }
      : { ADMIN: "Administrador", SUPERVISOR: "Supervisor", OPERATOR: "Operador" };
  return labels[role];
}
