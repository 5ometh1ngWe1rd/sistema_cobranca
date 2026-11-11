CREATE TYPE "DemandStatus" AS ENUM ('OPEN', 'IN_PROGRESS', 'WAITING', 'COMPLETED', 'CANCELLED');
CREATE TYPE "BusinessTaskStatus" AS ENUM ('TODO', 'IN_PROGRESS', 'DONE');
CREATE TYPE "EventStatus" AS ENUM ('SCHEDULED', 'CANCELLED');

CREATE TABLE "demand" (
    "id" TEXT NOT NULL,
    "title" VARCHAR(256) NOT NULL,
    "description" TEXT NOT NULL,
    "status" "DemandStatus" NOT NULL DEFAULT 'OPEN',
    "priority" "Priority" NOT NULL DEFAULT 'MEDIUM',
    "dueDate" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "enterpriseId" TEXT NOT NULL,
    "createdById" TEXT NOT NULL,
    "assigneeId" TEXT,
    CONSTRAINT "demand_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "business_task" (
    "id" TEXT NOT NULL,
    "title" VARCHAR(256) NOT NULL,
    "description" TEXT,
    "status" "BusinessTaskStatus" NOT NULL DEFAULT 'TODO',
    "dueDate" TIMESTAMP(3),
    "completedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "enterpriseId" TEXT NOT NULL,
    "demandId" TEXT NOT NULL,
    "createdById" TEXT NOT NULL,
    "assigneeId" TEXT,
    CONSTRAINT "business_task_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "calendar_event" (
    "id" TEXT NOT NULL,
    "title" VARCHAR(256) NOT NULL,
    "description" TEXT,
    "startsAt" TIMESTAMP(3) NOT NULL,
    "endsAt" TIMESTAMP(3) NOT NULL,
    "location" VARCHAR(256),
    "status" "EventStatus" NOT NULL DEFAULT 'SCHEDULED',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "enterpriseId" TEXT NOT NULL,
    "createdById" TEXT NOT NULL,
    "assigneeId" TEXT,
    "demandId" TEXT,
    CONSTRAINT "calendar_event_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "demand_enterpriseId_status_dueDate_idx" ON "demand"("enterpriseId", "status", "dueDate");
CREATE INDEX "demand_assigneeId_status_dueDate_idx" ON "demand"("assigneeId", "status", "dueDate");
CREATE INDEX "business_task_enterpriseId_status_dueDate_idx" ON "business_task"("enterpriseId", "status", "dueDate");
CREATE INDEX "business_task_demandId_status_idx" ON "business_task"("demandId", "status");
CREATE INDEX "business_task_assigneeId_status_dueDate_idx" ON "business_task"("assigneeId", "status", "dueDate");
CREATE INDEX "calendar_event_enterpriseId_status_startsAt_idx" ON "calendar_event"("enterpriseId", "status", "startsAt");
CREATE INDEX "calendar_event_assigneeId_status_startsAt_idx" ON "calendar_event"("assigneeId", "status", "startsAt");

ALTER TABLE "demand" ADD CONSTRAINT "demand_enterpriseId_fkey"
    FOREIGN KEY ("enterpriseId") REFERENCES "enterprise"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "demand" ADD CONSTRAINT "demand_createdById_fkey"
    FOREIGN KEY ("createdById") REFERENCES "user_role"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "demand" ADD CONSTRAINT "demand_assigneeId_fkey"
    FOREIGN KEY ("assigneeId") REFERENCES "user_role"("id") ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "business_task" ADD CONSTRAINT "business_task_enterpriseId_fkey"
    FOREIGN KEY ("enterpriseId") REFERENCES "enterprise"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "business_task" ADD CONSTRAINT "business_task_demandId_fkey"
    FOREIGN KEY ("demandId") REFERENCES "demand"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "business_task" ADD CONSTRAINT "business_task_createdById_fkey"
    FOREIGN KEY ("createdById") REFERENCES "user_role"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "business_task" ADD CONSTRAINT "business_task_assigneeId_fkey"
    FOREIGN KEY ("assigneeId") REFERENCES "user_role"("id") ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "calendar_event" ADD CONSTRAINT "calendar_event_enterpriseId_fkey"
    FOREIGN KEY ("enterpriseId") REFERENCES "enterprise"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "calendar_event" ADD CONSTRAINT "calendar_event_createdById_fkey"
    FOREIGN KEY ("createdById") REFERENCES "user_role"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "calendar_event" ADD CONSTRAINT "calendar_event_assigneeId_fkey"
    FOREIGN KEY ("assigneeId") REFERENCES "user_role"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "calendar_event" ADD CONSTRAINT "calendar_event_demandId_fkey"
    FOREIGN KEY ("demandId") REFERENCES "demand"("id") ON DELETE SET NULL ON UPDATE CASCADE;
