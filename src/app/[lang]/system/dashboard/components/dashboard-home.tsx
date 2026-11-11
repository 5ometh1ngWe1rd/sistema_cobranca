import { BusinessTaskStatus } from "@prisma/client";
import {
  formatManagementDate,
  getBusinessTaskStatusLabel,
  getPriorityLabel,
} from "@/lib/utils/business-management";
import SupervisorHeader from "./supervisor-header";

type DashboardTask = {
  id: string;
  title: string;
  status: BusinessTaskStatus;
  dueDate: Date | null;
  demand: { title: string; priority: "HIGH" | "MEDIUM" | "LOW" | "NO_PRIORITY" };
  assignee: { user: { name: string } } | null;
};

type DashboardHomeProps = {
  language: string;
  today: Date;
  tasks: DashboardTask[];
};

export default function DashboardHome({ language, today, tasks }: DashboardHomeProps) {
  const english = language === "enUs";
  const locale = english ? "en-US" : "pt-BR";
  const year = today.getUTCFullYear();
  const month = today.getUTCMonth();
  const day = today.getUTCDate();
  const firstWeekday = new Date(Date.UTC(year, month, 1)).getUTCDay();
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const weekdays = english
    ? ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
    : ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
  const leadingDays = english ? firstWeekday : (firstWeekday + 6) % 7;
  const monthLabel = new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(today);
  const startOfToday = Date.UTC(year, month, day);

  return (
    <div id="overview-dashboard" className="flex min-h-full flex-col bg-primary-background">
      <SupervisorHeader
        title={english ? "Overview" : "Visão geral"}
        subtitle={english ? "A clear view of your day." : "Um olhar simples sobre o seu dia."}
      />

      <main className="grid flex-1 content-start gap-6 p-4 sm:p-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <section
          aria-labelledby="dashboard-calendar-title"
          className="rounded-2xl border border-neutral bg-background p-5 shadow-sm sm:p-6"
        >
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <h2 id="dashboard-calendar-title" className="text-lg font-semibold text-foreground">
                {english ? "Calendar" : "Calendário"}
              </h2>
              <p className="mt-1 text-sm capitalize text-muted-foreground">{monthLabel}</p>
            </div>
            <span className="rounded-full bg-info-background px-3 py-1 text-xs font-semibold text-info-foreground">
              {english ? "Today" : "Hoje"}
            </span>
          </div>

          <div className="grid grid-cols-7 gap-y-2 text-center" aria-label={monthLabel}>
            {weekdays.map((weekday) => (
              <span
                key={weekday}
                aria-hidden="true"
                className="pb-2 text-xs font-medium text-muted-foreground"
              >
                {weekday}
              </span>
            ))}
            {Array.from({ length: leadingDays }, (_, index) => (
              <span key={`empty-${index}`} aria-hidden="true" />
            ))}
            {Array.from({ length: daysInMonth }, (_, index) => {
              const date = index + 1;
              const isToday = date === day;

              return (
                <span
                  key={date}
                  aria-current={isToday ? "date" : undefined}
                  aria-label={
                    isToday
                      ? `${date} ${monthLabel}, ${english ? "today" : "hoje"}`
                      : `${date} ${monthLabel}`
                  }
                  className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full text-sm ${
                    isToday
                      ? "bg-primary font-semibold text-primary-foreground shadow-sm"
                      : "text-foreground"
                  }`}
                >
                  {date}
                </span>
              );
            })}
          </div>
        </section>

        <section
          aria-labelledby="dashboard-tasks-title"
          className="rounded-2xl border border-neutral bg-background p-5 shadow-sm sm:p-6"
        >
          <div className="mb-4 flex items-center justify-between gap-4">
            <div>
              <h2 id="dashboard-tasks-title" className="text-lg font-semibold text-foreground">
                {english ? "Today’s priorities" : "Prioridades do dia"}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {english ? "Your most important open tasks." : "Suas tarefas em aberto mais importantes."}
              </p>
            </div>
            <span className="rounded-full bg-primary-background px-3 py-1 text-xs font-semibold text-primary">
              {tasks.length}
            </span>
          </div>

          {tasks.length === 0 ? (
            <p className="rounded-xl bg-neutral-background px-4 py-6 text-center text-sm text-muted-foreground">
              {english ? "No open tasks for today." : "Nenhuma tarefa em aberto para hoje."}
            </p>
          ) : (
            <ul className="divide-y divide-neutral">
              {tasks.map((task) => {
                const isOverdue =
                  task.dueDate !== null && task.dueDate.getTime() < startOfToday;

                return (
                  <li key={task.id} className="flex items-start gap-3 py-4 first:pt-2 last:pb-2">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-primary"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium text-foreground">{task.title}</p>
                      <p className="mt-1 truncate text-xs text-muted-foreground">
                        {task.demand.title}
                        {" · "}
                        {task.assignee?.user.name ?? (english ? "Unassigned" : "Sem responsável")}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <span className="inline-block rounded-full bg-info-background px-2.5 py-1 text-xs font-medium text-info-foreground">
                        {getPriorityLabel(task.demand.priority, language)}
                      </span>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {task.dueDate
                          ? isOverdue
                            ? `${english ? "Overdue" : "Atrasada"} · ${formatManagementDate(task.dueDate, language)}`
                            : formatManagementDate(task.dueDate, language)
                          : getBusinessTaskStatusLabel(task.status, language)}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}
