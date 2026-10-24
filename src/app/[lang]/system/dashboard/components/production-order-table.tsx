import type { OrderStatus, Priority } from "@prisma/client";
import type { DashboardProductionOrder } from "@/types/dashboard-lists.types";
import { FlagIcon } from "@/ui/icon";
import { priorityColor } from "@/components/combobox/descriptive-combobox/types";
import Link from "next/link";
import Router from "@/lib/router";

type ProductionOrderTableProps = {
  productionOrders: DashboardProductionOrder[];
  language: string;
};

const statusLabels: Record<OrderStatus, string> = {
  PLANNED: "Planejada",
  IN_PRODUCTION: "Em produção",
  PAUSED: "Pausada",
  COMPLETED: "Concluída",
  CANCELED: "Cancelada",
};

const priorityLabels: Record<Priority, string> = {
  HIGH: "Alta",
  MEDIUM: "Média",
  LOW: "Baixa",
  NO_PRIORITY: "Sem prioridade",
};

export default function ProductionOrderTable({ productionOrders, language }: ProductionOrderTableProps) {
  return (
    <section className="overflow-hidden rounded-xl border border-neutral bg-background shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-neutral bg-neutral-background font-semibold text-muted-foreground">
              <th className="px-4 py-3">Ordem</th>
              <th className="px-4 py-3">Prioridade</th>
              <th className="px-4 py-3">Cliente</th>
              <th className="px-4 py-3">Linha de produção</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Produzido / planejado</th>
              <th className="px-4 py-3">Entrega</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral">
            {productionOrders.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-6 text-center text-muted-foreground">
                  Nenhuma ordem de produção cadastrada.
                </td>
              </tr>
            )}
            {productionOrders.map((order) => (
              <tr key={order.id}>
                <td className="px-4 py-3 font-semibold text-foreground">
                  <Link
                    className="hover:underline"
                    href={Router.getDashboardProductionOrderPathname(language, order.id)}
                  >
                    {order.code}
                  </Link>
                </td>
                <td className="px-4 py-3">
                  <span className="inline-flex items-center gap-2 text-secondary-foreground">
                    <FlagIcon className={priorityColor[order.priority]} />
                    {priorityLabels[order.priority]}
                  </span>
                </td>
                <td className="px-4 py-3 text-secondary-foreground">{order.client.name}</td>
                <td className="px-4 py-3 text-secondary-foreground">
                  <span className="font-medium">{order.productionLine.code}</span>
                  <span className="block text-xs text-muted-foreground">{order.productionLine.name}</span>
                </td>
                <td className="px-4 py-3 text-secondary-foreground">{statusLabels[order.status]}</td>
                <td className="px-4 py-3 text-secondary-foreground">
                  {order.quantityProduced} / {order.quantityPlanned}
                </td>
                <td className="px-4 py-3 text-secondary-foreground">
                  {order.deliveryDate.toLocaleDateString("pt-BR")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
