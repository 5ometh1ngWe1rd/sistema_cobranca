import { Priority, TaskStatusType } from "@prisma/client";
import { getServerAuthSession } from "@/lib/auth/options";
import { notFound } from "next/navigation";
import { FlagIcon } from "@/ui/icon";
import { priorityColor } from "@/components/combobox/descriptive-combobox/types";
import * as Popover from "@/components/popover";
import Router from "@/lib/router";
import Url from "@/lib/url/url";
import Link from "next/link";
import prisma from "@/lib/prisma/prisma";
import SupervisorHeader from "../../components/supervisor-header";
import { Params } from "next/dist/server/request/params";

const priorityLabels: Record<Priority, string> = {
  HIGH: "Alta",
  MEDIUM: "Média",
  LOW: "Baixa",
  NO_PRIORITY: "Sem prioridade",
};

const taskStatusLabels: Record<TaskStatusType, string> = {
  NOT_STARTED: "Não iniciada",
  IN_PROGRESS: "Em andamento",
  PENDING: "Pendente",
  COMPLETED: "Concluída",
  PENDING_APPROVAL: "Aguardando aprovação",
  APPROVED: "Aprovada",
  BLOCKED: "Bloqueada",
};

export default async function ProductionOrderDetailsPage(props: { params: Promise<Params> }) {
  const url = await Url.create(props);
  const language = await url.getLanguage();
  const params = await props.params;
  const productionOrderId = params.productionOrderId;
  if (typeof productionOrderId !== "string") notFound();

  const session = await getServerAuthSession(language);
  const productionOrder = await prisma.productionOrder.findFirst({
    where: {
      id: productionOrderId,
      productionLine: { enterpriseId: session.currentOrgId },
    },
    select: {
      id: true,
      code: true,
      priority: true,
      quantityPlanned: true,
      quantityProduced: true,
      quantityScrapped: true,
      deliveryDate: true,
      status: true,
      client: { select: { name: true } },
      productionLine: { select: { code: true, name: true } },
      tasks: {
        orderBy: { stepOrder: "asc" },
        select: {
          id: true,
          code: true,
          name: true,
          priority: true,
          status: true,
          stepOrder: true,
          sector: { select: { name: true } },
        },
      },
    },
  });

  if (!productionOrder) notFound();

  return (
    <>
      <SupervisorHeader
        title={`Ordem de Produção ${productionOrder.code}`}
        subtitle="Detalhes e prioridade da ordem de produção"
      />
      <main className="flex-grow space-y-6 p-8">
        <Link
          className="text-sm font-medium text-primary hover:underline"
          href={Router.getDashboardProductionOrdersPathname(language)}
        >
          Voltar para ordens de produção
        </Link>

        <section className="rounded-xl border border-neutral bg-background p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-foreground">{productionOrder.code}</h2>
              <p className="mt-1 text-sm text-secondary-foreground">
                Cliente: {productionOrder.client.name} · Linha: {productionOrder.productionLine.code} -{" "}
                {productionOrder.productionLine.name}
              </p>
              <p className="mt-1 text-sm text-secondary-foreground">
                Quantidade: {productionOrder.quantityProduced} / {productionOrder.quantityPlanned} · Entrega:{" "}
                {productionOrder.deliveryDate.toLocaleDateString("pt-BR")}
              </p>
            </div>

            <div>
              <p className="mb-1 text-sm font-medium text-secondary-foreground">Prioridade da OP</p>
              <Popover.Priority
                actionId={productionOrder.id}
                type="productionOrder"
                priority={productionOrder.priority}
              >
                <button
                  type="button"
                  aria-label={`Alterar prioridade: ${priorityLabels[productionOrder.priority]}`}
                  className="inline-flex items-center gap-2 rounded-md border border-neutral px-3 py-2 font-medium text-foreground hover:bg-neutral-background"
                >
                  <FlagIcon className={priorityColor[productionOrder.priority]} />
                  {priorityLabels[productionOrder.priority]}
                </button>
              </Popover.Priority>
            </div>
          </div>
        </section>

        <section className="overflow-hidden rounded-xl border border-neutral bg-background shadow-sm">
          <div className="border-b border-neutral px-6 py-4">
            <h2 className="text-lg font-semibold text-foreground">Tarefas da OP</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              As tarefas herdam a prioridade definida para esta ordem de produção.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-neutral bg-neutral-background font-semibold text-muted-foreground">
                  <th className="px-6 py-3">Etapa</th>
                  <th className="px-6 py-3">Tarefa</th>
                  <th className="px-6 py-3">Setor</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Prioridade herdada</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral">
                {productionOrder.tasks.map((task) => (
                  <tr key={task.id}>
                    <td className="px-6 py-3 text-secondary-foreground">{task.stepOrder}</td>
                    <td className="px-6 py-3 font-medium text-foreground">{task.name}</td>
                    <td className="px-6 py-3 text-secondary-foreground">{task.sector.name}</td>
                    <td className="px-6 py-3 text-secondary-foreground">{taskStatusLabels[task.status]}</td>
                    <td className="px-6 py-3">
                      <span className="inline-flex items-center gap-2 text-secondary-foreground">
                        <FlagIcon className={priorityColor[task.priority]} />
                        {priorityLabels[task.priority]}
                      </span>
                    </td>
                  </tr>
                ))}
                {productionOrder.tasks.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-6 py-6 text-center text-muted-foreground">
                      Nenhuma tarefa vinculada a esta ordem de produção.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </>
  );
}
