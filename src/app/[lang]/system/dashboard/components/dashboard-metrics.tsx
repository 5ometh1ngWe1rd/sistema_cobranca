import type { SupervisorDashboardProductionLine } from "@/types/supervisor-dashboard.types";

type DashboardMetricsProps = {
  sectorCount: number;
  productionLines: SupervisorDashboardProductionLine[];
  activeProductionOrders: number;
  completedPiecesToday: number;
};

const metricCardClass =
  "flex items-center justify-between rounded-xl border border-neutral bg-background p-6 shadow-sm";

export default function DashboardMetrics({
  sectorCount,
  productionLines,
  activeProductionOrders,
  completedPiecesToday,
}: DashboardMetricsProps) {
  const activeLinesCount = productionLines.filter((line) => line.active).length;

  return (
    <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <div className={metricCardClass}>
        <div>
          <span className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Setores</span>
          <div className="mt-1 text-4xl font-extrabold text-foreground">{sectorCount}</div>
          <span className="mt-2 block text-xs text-muted-foreground">Cadastrados na Planta</span>
        </div>
        <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-info bg-info-background text-2xl text-info">
          🏢
        </div>
      </div>

      <div className={metricCardClass}>
        <div>
          <span className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Linhas de Produção
          </span>
          <div className="mt-1 text-4xl font-extrabold text-foreground">{activeLinesCount}</div>
          <span className="mt-2 block text-xs text-muted-foreground">Cadastradas e Ativas</span>
        </div>
        <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-info bg-info-background text-2xl text-info">
          ⚙️
        </div>
      </div>

      <div className={metricCardClass}>
        <div>
          <span className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            OP em Execução
          </span>
          <div className="mt-1 text-4xl font-extrabold text-primary">{activeProductionOrders}</div>
          <span className="mt-2 block text-xs font-medium text-primary">
            Ordens com status IN_PRODUCTION
          </span>
        </div>
        <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-info bg-info-background text-2xl text-info">
          🔧
        </div>
      </div>

      <div className={metricCardClass}>
        <div>
          <span className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Concluídas Hoje
          </span>
          <div className="mt-1 text-4xl font-extrabold text-success">{completedPiecesToday}</div>
          <span className="mt-2 block text-xs font-medium text-success">
            Peças concluídas hoje
          </span>
        </div>
        <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-success bg-success-background text-2xl text-success">
          ✓
        </div>
      </div>
    </section>
  );
}
