import type { LineStatus } from "@prisma/client";
import Link from "next/link";
import type { SupervisorDashboardProductionLine } from "@/types/supervisor-dashboard.types";

type ProductionLineTableProps = {
  productionLines: SupervisorDashboardProductionLine[];
  previewLimit?: number;
  viewMoreHref?: string;
};

const lineStatusLabels: Record<LineStatus, string> = {
  OPERATING: "Em Produção",
  MAINTENANCE: "Manutenção",
  STOPPED: "Parada",
};

export default function ProductionLineTable({
  productionLines,
  previewLimit,
  viewMoreHref,
}: ProductionLineTableProps) {
  const displayedProductionLines = previewLimit
    ? productionLines.slice(0, previewLimit)
    : productionLines;

  return (
    <section
      id="production-lines"
      className="rounded-xl border border-neutral bg-background p-6 shadow-sm lg:col-span-2"
    >
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-foreground">Linhas de Produção Cadastradas</h3>
          <p className="text-xs text-muted-foreground">Alocação e ordens correntes em cada linha</p>
        </div>
        {viewMoreHref && previewLimit !== undefined && (
          <Link
            href={viewMoreHref}
            className="rounded-lg bg-primary px-4 py-2 text-xs font-bold text-light-foreground transition-colors hover:bg-primary/90"
          >
            Ver mais linhas
          </Link>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-neutral bg-neutral-background font-semibold text-muted-foreground">
              <th className="px-3 pb-3">Código / Linha</th>
              <th className="px-3 pb-3">Setor</th>
              <th className="px-3 pb-3">Status</th>
              <th className="px-3 pb-3">OP Atual</th>
              <th className="px-3 pb-3">Operador</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral">
            {displayedProductionLines.length === 0 && (
              <tr>
                <td colSpan={5} className="px-3 py-6 text-center text-muted-foreground">
                  Nenhuma linha de produção cadastrada.
                </td>
              </tr>
            )}
            {displayedProductionLines.map((line) => (
              <tr key={line.id} className="transition-colors hover:bg-neutral-background">
                <td className="px-3 py-3.5">
                  <span className="font-bold text-foreground">{line.code}</span>
                  <span className="block text-xs text-muted-foreground">{line.name}</span>
                </td>
                <td className="px-3 py-3.5 font-medium text-secondary-foreground">{line.sectors}</td>
                <td className="px-3 py-3.5">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                      !line.active
                        ? "bg-neutral-background text-muted-foreground"
                        : line.status === "OPERATING"
                          ? "bg-success-background text-success-foreground"
                          : line.status === "MAINTENANCE"
                            ? "bg-warning-background text-warning-foreground"
                            : "bg-danger-background text-danger-foreground"
                    }`}
                  >
                    {line.active ? lineStatusLabels[line.status] : "Inativa"}
                  </span>
                </td>
                <td className="px-3 py-3.5 font-semibold text-foreground">{line.currentOrders}</td>
                <td className="px-3 py-3.5 text-secondary-foreground">{line.operators}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
