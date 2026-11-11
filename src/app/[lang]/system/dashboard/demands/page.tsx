import { Params } from "next/dist/server/request/params";
import { getServerAuthSession } from "@/lib/auth/options";
import { createDemand, updateDemandStatus } from "@/lib/actions/business-management";
import { findBusinessDemands } from "@/lib/data/business-management.data";
import Url from "@/lib/url/url";
import SupervisorHeader from "../components/supervisor-header";
import {
  formatManagementDate,
  getDemandStatusLabel,
  getPriorityLabel,
  getRoleLabel,
} from "@/lib/utils/business-management";
import { DemandStatus, Priority } from "@prisma/client";

const fieldClass =
  "w-full rounded-md border border-neutral bg-background px-3 py-2 text-sm text-foreground";

export default async function BusinessDemandsPage(props: { params: Promise<Params> }) {
  const url = await Url.create(props);
  const language = await url.getLanguage();
  const english = language === "enUs";
  const session = await getServerAuthSession(language);
  const { demands, assignees } = await findBusinessDemands(session.currentOrgId);

  return (
    <>
      <SupervisorHeader
        title={english ? "Demands" : "Demandas"}
        subtitle={
          english
            ? "Register requests, assign owners and track progress."
            : "Registre solicitações, atribua responsáveis e acompanhe o andamento."
        }
      />
      <main className="flex-grow space-y-6 p-4 sm:p-8">
        <section className="rounded-lg border border-neutral bg-background p-5">
          <h2 className="mb-4 text-lg font-bold text-foreground">
            {english ? "Create a demand" : "Cadastrar demanda"}
          </h2>
          <form action={createDemand} className="grid gap-4 md:grid-cols-2">
            <input type="hidden" name="lang" value={language} />
            <label className="space-y-1 text-sm font-medium text-foreground">
              {english ? "Title" : "Título"}
              <input className={fieldClass} name="title" required maxLength={256} />
            </label>
            <label className="space-y-1 text-sm font-medium text-foreground">
              {english ? "Owner" : "Responsável"}
              <select className={fieldClass} name="assigneeId" defaultValue="">
                <option value="">{english ? "Unassigned" : "Sem responsável"}</option>
                {assignees.map((assignee) => (
                  <option value={assignee.id} key={assignee.id}>
                    {assignee.name} · {getRoleLabel(assignee.role, language)}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-1 text-sm font-medium text-foreground">
              {english ? "Description" : "Descrição"}
              <textarea className={fieldClass} name="description" rows={3} required />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-1 text-sm font-medium text-foreground">
                {english ? "Priority" : "Prioridade"}
                <select className={fieldClass} name="priority" defaultValue={Priority.MEDIUM}>
                  {Object.values(Priority).map((priority) => (
                    <option value={priority} key={priority}>
                      {getPriorityLabel(priority, language)}
                    </option>
                  ))}
                </select>
              </label>
              <label className="space-y-1 text-sm font-medium text-foreground">
                {english ? "Due date" : "Prazo"}
                <input className={fieldClass} name="dueDate" type="date" />
              </label>
            </div>
            <div className="flex items-end md:col-span-2 md:justify-end">
              <button
                type="submit"
                className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90"
              >
                {english ? "Create demand" : "Criar demanda"}
              </button>
            </div>
          </form>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-bold text-foreground">
            {english ? "All demands" : "Todas as demandas"} ({demands.length})
          </h2>
          {demands.length === 0 ? (
            <div className="rounded-lg border border-neutral bg-background p-6 text-sm text-muted-foreground">
              {english ? "No demands registered yet." : "Nenhuma demanda cadastrada."}
            </div>
          ) : (
            demands.map((demand) => (
              <article key={demand.id} className="space-y-4 rounded-lg border border-neutral bg-background p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold text-foreground">{demand.title}</h3>
                    <p className="mt-1 whitespace-pre-wrap text-sm text-muted-foreground">
                      {demand.description}
                    </p>
                    <p className="mt-2 text-xs text-muted-foreground">
                      {english ? "Owner" : "Responsável"}:{" "}
                      {demand.assignee?.user.name ?? (english ? "Unassigned" : "Sem responsável")}
                      {" · "}
                      {english ? "Priority" : "Prioridade"}: {getPriorityLabel(demand.priority, language)}
                      {" · "}
                      {demand.dueDate
                        ? `${english ? "Due" : "Prazo"}: ${formatManagementDate(demand.dueDate, language)}`
                        : english
                          ? "No due date"
                          : "Sem prazo"}
                    </p>
                  </div>
                  <form action={updateDemandStatus} className="flex items-center gap-2">
                    <input type="hidden" name="lang" value={language} />
                    <input type="hidden" name="demandId" value={demand.id} />
                    <select className={fieldClass} name="status" defaultValue={demand.status}>
                      {Object.values(DemandStatus).map((status) => (
                        <option value={status} key={status}>
                          {getDemandStatusLabel(status, language)}
                        </option>
                      ))}
                    </select>
                    <button
                      type="submit"
                      className="shrink-0 rounded-md border border-neutral px-3 py-2 text-sm font-semibold text-foreground hover:bg-primary-background"
                    >
                      {english ? "Save" : "Salvar"}
                    </button>
                  </form>
                </div>

                <div className="border-t border-neutral pt-3">
                  <h4 className="mb-2 text-sm font-semibold text-foreground">
                    {english ? "Tasks" : "Tarefas"} ({demand.tasks.length})
                  </h4>
                  {demand.tasks.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                      {english
                        ? "No tasks linked yet. Add one in the Tasks section."
                        : "Nenhuma tarefa vinculada. Cadastre uma na seção Tarefas."}
                    </p>
                  ) : (
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      {demand.tasks.map((task) => (
                        <li key={task.id}>
                          {task.title} · {task.assignee?.user.name ?? (english ? "Unassigned" : "Sem responsável")}
                          {task.dueDate ? ` · ${formatManagementDate(task.dueDate, language)}` : ""}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))
          )}
        </section>
      </main>
    </>
  );
}
