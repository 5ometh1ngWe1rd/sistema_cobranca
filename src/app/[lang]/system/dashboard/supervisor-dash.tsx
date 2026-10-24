import type {
  SupervisorDashboardProductionLine,
  SupervisorDashboardSector,
} from "@/types/supervisor-dashboard.types";
import DashboardMetrics from "./components/dashboard-metrics";
import ProductionLineTable from "./components/production-line-table";
import SectorSummary from "./components/sector-summary";
import SupervisorHeader from "./components/supervisor-header";
import Router from "@/lib/router";

type SupervisorDashboardProps = {
  sectors: SupervisorDashboardSector[];
  productionLines: SupervisorDashboardProductionLine[];
  activeProductionOrders: number;
  completedPiecesToday: number;
  language: string;
};

export default function SupervisorDashboard({
  sectors,
  productionLines,
  activeProductionOrders,
  completedPiecesToday,
  language,
}: SupervisorDashboardProps) {
  const allLinesOperating =
    productionLines.length > 0 &&
    productionLines.every((line) => line.status === "OPERATING");

  return (
    <>
      <SupervisorHeader
        hasProductionLines={productionLines.length > 0}
        allLinesOperating={allLinesOperating}
        showPlantStatus
      />
      <main id="overview" className="flex-grow space-y-8 p-8">
        <DashboardMetrics
          sectorCount={sectors.length}
          productionLines={productionLines}
          activeProductionOrders={activeProductionOrders}
          completedPiecesToday={completedPiecesToday}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <SectorSummary
            sectors={sectors}
            previewLimit={3}
            viewMoreHref={Router.getDashboardSectorsPathname(language)}
          />
          <ProductionLineTable
            productionLines={productionLines}
            previewLimit={4}
            viewMoreHref={Router.getDashboardProductionLinesPathname(language)}
          />
        </div>
      </main>
    </>
  );
}
