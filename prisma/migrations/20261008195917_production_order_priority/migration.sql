ALTER TABLE "production_order"
ADD COLUMN "priority" "Priority" NOT NULL DEFAULT 'MEDIUM';

UPDATE "task" AS task
SET "priority" = production_order."priority"
FROM "production_order" AS production_order
WHERE task."productionOrderId" = production_order."id";
