-- AlterTable
ALTER TABLE "enterprise" ADD COLUMN     "orderCounter" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "taskCounter" INTEGER NOT NULL DEFAULT 0;
