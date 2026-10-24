import type { SectorStatus } from "@prisma/client";
import Link from "next/link";
import type { SupervisorDashboardSector } from "@/types/supervisor-dashboard.types";

type SectorSummaryProps = {
  sectors: SupervisorDashboardSector[];
  previewLimit?: number;
  viewMoreHref?: string;
};

const sectorStatusLabels: Record<SectorStatus, string> = {
  NORMAL: "NORMAL",
  ALERT: "ALERTA",
  STOPPED: "PARADO",
};

export default function SectorSummary({ sectors, previewLimit, viewMoreHref }: SectorSummaryProps) {
  const displayedSectors = previewLimit ? sectors.slice(0, previewLimit) : sectors;

  return (
    <section
      id="sectors-summary"
      className="flex flex-col justify-between rounded-xl border border-neutral bg-background p-6 shadow-sm lg:col-span-1"
    >
      <div>
        <div className="mb-6 flex items-center justify-between">
          <h3 className="text-lg font-bold text-foreground">Setores Cadastrados</h3>
          <span className="rounded-md bg-neutral-background px-2.5 py-1 text-xs font-semibold text-muted-foreground">
            Total: {sectors.length}
          </span>
        </div>

        <div className="space-y-4">
          {displayedSectors.length === 0 && (
            <p className="text-sm text-muted-foreground">Nenhum setor cadastrado.</p>
          )}
          {displayedSectors.map((sector) => (
            <div
              key={sector.id}
              className="flex items-center justify-between rounded-lg border border-neutral bg-neutral-background p-4"
            >
              <div>
                <h4 className="text-sm font-bold text-foreground">{sector.name}</h4>
                <div className="mt-1 flex gap-3 text-xs text-muted-foreground">
                  <span>⚙️ {sector.linesCount} Linhas</span>
                  <span>👷 {sector.activeOperators} Operadores</span>
                </div>
              </div>

              <span
                className={`rounded px-2 py-1 text-xs font-bold ${
                  sector.status === "NORMAL"
                    ? "bg-success-background text-success-foreground"
                    : sector.status === "ALERT"
                      ? "bg-warning-background text-warning-foreground"
                      : "bg-danger-background text-danger-foreground"
                }`}
              >
                {sectorStatusLabels[sector.status]}
              </span>
            </div>
          ))}
        </div>
      </div>

      {viewMoreHref && previewLimit !== undefined && (
        <Link
          href={viewMoreHref}
          className="mt-6 w-full rounded-lg border border-neutral bg-neutral-background py-3 text-center text-sm font-bold text-secondary-foreground transition-colors hover:bg-secondary-background"
        >
          Ver mais setores
        </Link>
      )}
    </section>
  );
}
