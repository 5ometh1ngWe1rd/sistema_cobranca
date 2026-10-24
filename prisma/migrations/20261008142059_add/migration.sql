-- CreateTable
CREATE TABLE "production_output_record" (
    "id" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL,
    "recordedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "productionOrderId" TEXT NOT NULL,

    CONSTRAINT "production_output_record_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "production_output_record_recordedAt_idx" ON "production_output_record"("recordedAt");

-- CreateIndex
CREATE INDEX "production_output_record_productionOrderId_recordedAt_idx" ON "production_output_record"("productionOrderId", "recordedAt");

-- AddForeignKey
ALTER TABLE "production_output_record" ADD CONSTRAINT "production_output_record_productionOrderId_fkey" FOREIGN KEY ("productionOrderId") REFERENCES "production_order"("id") ON DELETE CASCADE ON UPDATE CASCADE;
