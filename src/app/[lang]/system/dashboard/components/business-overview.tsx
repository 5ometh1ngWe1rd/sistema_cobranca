import Link from "next/link";
import Router from "@/lib/router";
import {
  formatManagementDate,
  formatManagementDateTime,
  getDemandStatusLabel,
  getPriorityLabel,
} from "@/lib/utils/business-management";

type BusinessOverviewProps = {
  language: string;
  data: {
    demands: {
      id: string;
      title: string;
      status: "OPEN" | "IN_PROGRESS" | "WAITING" | "COMPLETED" | "CANCELLED";
      priority: "HIGH" | "MEDIUM" | "LOW" | "NO_PRIORITY";
      dueDate: Date | null;
      assignee: { user: { name: string } } | null;
      _count: { tasks: number };
    }[];
    overdueTasks: number;
    upcomingEvents: {
      id: string;
      title: string;
      startsAt: Date;
      endsAt: Date;
      location: string | null;
      assignee: { user: { name: string } } | null;
    }[];
    totalDemands: number;
    inProgressDemands: number;
    openDemands: number;
  };
};

export default function BusinessOverview({ language, data }: BusinessOverviewProps) {
  const english = language === "enUs";
  const demandsPath = Router.getDashboardDemandsPathname(language);
  const calendarPath = Router.getDashboardCalendarPathname(language);

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-foreground">
          {english ? "Business activity" : "Atividades da empresa"}
        </h2>
        <p className="text-sm text-muted-foreground">
          {english
            ? "Demand progress, deadlines and upcoming commitments."
            : "Acompanhe demandas, prazos e próximos compromissos."}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: english ? "Total demands" : "Demandas cadastradas",
            value: data.totalDemands,
          },
          {
            label: english ? "Open / waiting" : "Abertas / aguardando",
            value: data.openDemands,
          },
          {
            label: english ? "In progress" : "Em andamento",
            value: data.inProgressDemands,
          },
          {
            label: english ? "Overdue tasks" : "Tarefas atrasadas",
            value: data.overdueTasks,
          },
        ].map((metric) => (
          <div key={metric.label} className="rounded-lg border border-neutral bg-background p-5">
            <p className="text-sm text-muted-foreground">{metric.label}</p>
            <p className="mt-1 text-3xl font-bold text-foreground">{metric.value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <section className="rounded-lg border border-neutral bg-background p-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h3 className="font-bold text-foreground">
              {english ? "Active demands" : "Demandas em aberto"}
            </h3>
            <Link href={demandsPath} className="text-sm font-semibold text-primary hover:underline">
              {english ? "View all" : "Ver todas"}
            </Link>
          </div>
          {data.demands.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              {english ? "No active demands yet." : "Nenhuma demanda ativa no momento."}
            </p>
          ) : (
            <ul className="divide-y divide-neutral">
              {data.demands.map((demand) => (
                <li key={demand.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-foreground">{demand.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {demand.assignee?.user.name ?? (english ? "Unassigned" : "Sem responsável")}
                      {" · "}
                      {demand._count.tasks} {english ? "tasks" : "tarefas"}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-xs font-medium text-foreground">
                      {getDemandStatusLabel(demand.status, language)}
                      {" · "}
                      {getPriorityLabel(demand.priority, language)}
                    </p>
                    {demand.dueDate && (
                      <p className="text-xs text-muted-foreground">
                        {formatManagementDate(demand.dueDate, language)}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-lg border border-neutral bg-background p-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h3 className="font-bold text-foreground">
              {english ? "Upcoming commitments" : "Próximos compromissos"}
            </h3>
            <Link href={calendarPath} className="text-sm font-semibold text-primary hover:underline">
              {english ? "Open agenda" : "Abrir agenda"}
            </Link>
          </div>
          {data.upcomingEvents.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              {english ? "No upcoming commitments this week." : "Nenhum compromisso para os próximos dias."}
            </p>
          ) : (
            <ul className="divide-y divide-neutral">
              {data.upcomingEvents.map((event) => (
                <li key={event.id} className="py-3">
                  <p className="font-semibold text-foreground">{event.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatManagementDateTime(event.startsAt, language)}
                    {" · "}
                    {event.assignee?.user.name ?? (english ? "No owner" : "Sem responsável")}
                    {event.location ? ` · ${event.location}` : ""}
                  </p>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-3 text-xs text-muted-foreground">
            {english ? "Times are shown in UTC." : "Horários exibidos em UTC."}
          </p>
        </section>
      </div>
    </section>
  );
}
