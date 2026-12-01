import type { BusinessTaskStatus } from "@prisma/client";
import SupervisorHeader from "./supervisor-header";
import DashboardTaskBoards from "./dashboard-task-boards";
import DashboardCalendar from "./dashboard-calendar";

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
  selectedDate: Date;
  tasks: DashboardTask[];
  completedTasks: DashboardTask[];
};

export default function DashboardHome({ language, today, selectedDate, tasks, completedTasks }: DashboardHomeProps) {
  const english = language === "enUs";

  return (
    <div id="overview-dashboard" className="flex min-h-full flex-col bg-primary-background">
      <SupervisorHeader
        title={english ? "Overview" : "Visão geral"}
        subtitle={english ? "A clear view of your day." : "Um olhar simples sobre o seu dia."}
      />

      <main className="grid flex-1 content-start gap-6 p-4 sm:p-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <DashboardCalendar language={language} today={today} selectedDate={selectedDate} />
        <DashboardTaskBoards
          language={language}
          selectedDate={selectedDate}
          tasks={tasks}
          completedTasks={completedTasks}
        />
      </main>
    </div>
  );
}
