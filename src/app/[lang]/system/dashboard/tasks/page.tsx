import { Params } from "next/dist/server/request/params";
import { getServerAuthSession } from "@/lib/auth/options";
import { createBusinessTask, updateBusinessTaskStatus } from "@/lib/actions/business-management";
import { findBusinessTasks } from "@/lib/data/business-management.data";
import Url from "@/lib/url/url";
import SupervisorHeader from "../components/supervisor-header";
import {
  formatManagementDate,
  getBusinessTaskStatusLabel,
  getRoleLabel,
} from "@/lib/utils/business-management";
import { BusinessTaskStatus } from "@prisma/client";

const fieldClass =
  "w-full rounded-md border border-neutral bg-background px-3 py-2 text-sm text-foreground";

export default async function BusinessTasksPage(props: { params: Promise<Params> }) {
  const url = await Url.create(props);
  const language = await url.getLanguage();
  const english = language === "enUs";
  const session = await getServerAuthSession(language);
  const { tasks, demands, assignees } = await findBusinessTasks(session.currentOrgId);

  return (
    <>
      <SupervisorHeader
        title={english ? "Tasks" : "Tarefas"}
        subtitle={
          english
            ? "Break demands into assigned, trackable work."
            : "Desdobre demandas em atividades atribuídas e acompanhe a execução."
        }
      />
      <main className="flex-grow space-y-6 p-4 sm:p-8">
        <section className="rounded-lg border border-neutral bg-background p-5">
          <h2 className="mb-4 text-lg font-bold text-foreground">
            {english ? "Create a task" : "Cadastrar tarefa"}
          </h2>
          {demands.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              {english ? "Create an active demand before adding tasks." : "Cadastre uma demanda ativa antes de criar tarefas."}
            </p>
          ) : (
            <form action={createBusinessTask} className="grid gap-4 md:grid-cols-2">
              <input type="hidden" name="lang" value={language} />
              <label className="space-y-1 text-sm font-medium text-foreground">
                {english ? "Task title" : "Título da tarefa"}
                <input className={fieldClass} name="title" required maxLength={256} />
              </label>
              <label className="space-y-1 text-sm font-medium text-foreground">
                {english ? "Demand" : "Demanda"}
                <select className={fieldClass} name="demandId" required defaultValue="">
                  <option value="" disabled>
                    {english ? "Select a demand" : "Selecione uma demanda"}
                  </option>
                  {demands.map((demand) => (
                    <option value={demand.id} key={demand.id}>
                      {demand.title}
                    </option>
                  ))}
                </select>
              </label>
              <label className="space-y-1 text-sm font-medium text-foreground">
                {english ? "Description" : "Descrição"}
                <textarea className={fieldClass} name="description" rows={3} />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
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
                  {english ? "Due date" : "Prazo"}
                  <input className={fieldClass} name="dueDate" type="date" />
                </label>
              </div>
              <div className="flex items-end md:col-span-2 md:justify-end">
                <button
                  type="submit"
                  className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90"
                >
                  {english ? "Create task" : "Criar tarefa"}
                </button>
              </div>
            </form>
          )}
        </section>

        <section className="overflow-hidden rounded-lg border border-neutral bg-background">
          <div className="border-b border-neutral px-5 py-4">
            <h2 className="font-bold text-foreground">
              {english ? "All tasks" : "Todas as tarefas"} ({tasks.length})
            </h2>
          </div>
          {tasks.length === 0 ? (
            <p className="p-5 text-sm text-muted-foreground">
              {english ? "No tasks registered yet." : "Nenhuma tarefa cadastrada."}
            </p>
          ) : (
            <ul className="divide-y divide-neutral">
              {tasks.map((task) => (
                <li key={task.id} className="flex flex-wrap items-center justify-between gap-4 p-5">
                  <div className="min-w-0">
                    <h3 className="font-semibold text-foreground">{task.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {task.demand.title} · {task.assignee?.user.name ?? (english ? "Unassigned" : "Sem responsável")}
                      {task.dueDate ? ` · ${formatManagementDate(task.dueDate, language)}` : ""}
                    </p>
                    {task.description && (
                      <p className="mt-1 whitespace-pre-wrap text-sm text-muted-foreground">
                        {task.description}
                      </p>
                    )}
                  </div>
                  <form action={updateBusinessTaskStatus} className="flex items-center gap-2">
                    <input type="hidden" name="lang" value={language} />
                    <input type="hidden" name="taskId" value={task.id} />
                    <select className={fieldClass} name="status" defaultValue={task.status}>
                      {Object.values(BusinessTaskStatus).map((status) => (
                        <option value={status} key={status}>
                          {getBusinessTaskStatusLabel(status, language)}
                        </option>
                      ))}
                    </select>
                    <button
                      type="submit"
                      className="rounded-md border border-neutral px-3 py-2 text-sm font-semibold text-foreground hover:bg-primary-background"
                    >
                      {english ? "Save" : "Salvar"}
                    </button>
                  </form>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </>
  );
}
