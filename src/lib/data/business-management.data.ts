import { BusinessTaskStatus, DemandStatus, EventStatus } from "@prisma/client";
import prisma from "@/lib/prisma/prisma";

export async function findBusinessDashboardData(enterpriseId: string) {
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setUTCHours(24, 0, 0, 0);
  const nextWeek = new Date(tomorrow);
  nextWeek.setUTCDate(nextWeek.getUTCDate() + 7);

  const [demands, tasks, events, counts] = await Promise.all([
    prisma.demand.findMany({
      where: {
        enterpriseId,
        status: { notIn: [DemandStatus.COMPLETED, DemandStatus.CANCELLED] },
      },
      select: {
        id: true,
        title: true,
        status: true,
        priority: true,
        dueDate: true,
        assignee: { select: { user: { select: { name: true } } } },
        _count: { select: { tasks: true } },
      },
      orderBy: [{ dueDate: "asc" }, { createdAt: "desc" }],
      take: 6,
    }),
    prisma.businessTask.count({
      where: {
        enterpriseId,
        status: { not: BusinessTaskStatus.DONE },
        dueDate: { lt: now },
      },
    }),
    prisma.calendarEvent.findMany({
      where: {
        enterpriseId,
        status: EventStatus.SCHEDULED,
        startsAt: { gte: now, lt: nextWeek },
      },
      select: {
        id: true,
        title: true,
        startsAt: true,
        endsAt: true,
        location: true,
        assignee: { select: { user: { select: { name: true } } } },
      },
      orderBy: { startsAt: "asc" },
      take: 6,
    }),
    prisma.demand.groupBy({
      by: ["status"],
      where: { enterpriseId },
      _count: { _all: true },
    }),
  ]);

  const statusCounts = Object.fromEntries(counts.map(({ status, _count }) => [status, _count._all]));

  return {
    demands,
    overdueTasks: tasks,
    upcomingEvents: events,
    totalDemands: counts.reduce((total, { _count }) => total + _count._all, 0),
    inProgressDemands: statusCounts[DemandStatus.IN_PROGRESS] ?? 0,
    openDemands:
      (statusCounts[DemandStatus.OPEN] ?? 0) + (statusCounts[DemandStatus.WAITING] ?? 0),
  };
}

export async function findBusinessDashboardTasksForDate(enterpriseId: string, date: Date) {
  const startOfDate = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const nextDate = new Date(startOfDate);
  nextDate.setUTCDate(nextDate.getUTCDate() + 1);
  const taskSelection = {
    id: true,
    title: true,
    status: true,
    dueDate: true,
    demand: { select: { title: true, priority: true } },
    assignee: { select: { user: { select: { name: true } } } },
  } as const;

  const [tasks, completedTasks] = await Promise.all([
    prisma.businessTask.findMany({
      where: {
        enterpriseId,
        status: { not: BusinessTaskStatus.DONE },
        dueDate: { gte: startOfDate, lt: nextDate },
      },
      select: taskSelection,
      orderBy: [{ demand: { priority: "asc" } }, { dueDate: "asc" }, { createdAt: "asc" }],
      take: 6,
    }),
    prisma.businessTask.findMany({
      where: {
        enterpriseId,
        status: BusinessTaskStatus.DONE,
        completedAt: { gte: startOfDate, lt: nextDate },
      },
      select: taskSelection,
      orderBy: [{ completedAt: "desc" }, { createdAt: "asc" }],
    }),
  ]);

  return { tasks, completedTasks };
}

export async function findBusinessDemands(enterpriseId: string) {
  const [demands, assignees] = await Promise.all([
    prisma.demand.findMany({
      where: { enterpriseId },
      select: {
        id: true,
        title: true,
        description: true,
        status: true,
        priority: true,
        dueDate: true,
        createdAt: true,
        assigneeId: true,
        assignee: { select: { user: { select: { name: true } } } },
        tasks: {
          select: {
            id: true,
            title: true,
            status: true,
            dueDate: true,
            assigneeId: true,
            assignee: { select: { user: { select: { name: true } } } },
          },
          orderBy: [{ dueDate: "asc" }, { createdAt: "asc" }],
        },
      },
      orderBy: [{ dueDate: "asc" }, { createdAt: "desc" }],
    }),
    findActiveAssignees(enterpriseId),
  ]);

  return { demands, assignees };
}

export async function findBusinessTasks(enterpriseId: string) {
  const [tasks, demands, assignees] = await Promise.all([
    prisma.businessTask.findMany({
      where: { enterpriseId },
      select: {
        id: true,
        title: true,
        description: true,
        status: true,
        dueDate: true,
        demandId: true,
        assigneeId: true,
        demand: { select: { title: true } },
        assignee: { select: { user: { select: { name: true } } } },
      },
      orderBy: [{ dueDate: "asc" }, { createdAt: "desc" }],
    }),
    prisma.demand.findMany({
      where: { enterpriseId, status: { notIn: [DemandStatus.COMPLETED, DemandStatus.CANCELLED] } },
      select: { id: true, title: true },
      orderBy: { title: "asc" },
    }),
    findActiveAssignees(enterpriseId),
  ]);

  return { tasks, demands, assignees };
}

export async function findBusinessCalendar(enterpriseId: string) {
  const [events, demands, assignees] = await Promise.all([
    prisma.calendarEvent.findMany({
      where: { enterpriseId },
      select: {
        id: true,
        title: true,
        description: true,
        startsAt: true,
        endsAt: true,
        location: true,
        status: true,
        demand: { select: { title: true } },
        assignee: { select: { user: { select: { name: true } } } },
      },
      orderBy: { startsAt: "asc" },
    }),
    prisma.demand.findMany({
      where: { enterpriseId, status: { notIn: [DemandStatus.COMPLETED, DemandStatus.CANCELLED] } },
      select: { id: true, title: true },
      orderBy: { title: "asc" },
    }),
    findActiveAssignees(enterpriseId),
  ]);

  return { events, demands, assignees };
}

async function findActiveAssignees(enterpriseId: string) {
  const userRoles = await prisma.userRole.findMany({
    where: {
      enterpriseId,
      active: true,
      blocked: false,
      user: { active: true },
    },
    select: {
      id: true,
      role: true,
      user: { select: { name: true } },
    },
    orderBy: { user: { name: "asc" } },
  });

  return userRoles.map(({ id, role, user }) => ({ id, name: user.name, role }));
}
