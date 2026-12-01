import { getServerAuthSession } from "@/lib/auth/options";
import { findBusinessDashboardTasksForDate } from "@/lib/data/business-management.data";
import Url from "@/lib/url/url";
import { Params } from "next/dist/server/request/params";
import DashboardHome from "./components/dashboard-home";

export default async function SupervisorDashboardPage(props: {
  params: Promise<Params>;
  searchParams: Promise<{ date?: string | string[] }>;
}) {
  const url = await Url.create({ params: props.params });
  const language = await url.getLanguage();
  const session = await getServerAuthSession(language);
  const today = new Date();
  const searchParams = await props.searchParams;
  const selectedDate = typeof searchParams.date === "string" ? (parseDashboardDate(searchParams.date) ?? today) : today;
  const { tasks, completedTasks } = await findBusinessDashboardTasksForDate(session.currentOrgId, selectedDate);

  return (
    <DashboardHome
      language={language}
      today={today}
      selectedDate={selectedDate}
      tasks={tasks}
      completedTasks={completedTasks}
    />
  );
}

function parseDashboardDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;

  const parsedDate = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(parsedDate.getTime()) && parsedDate.toISOString().slice(0, 10) === value ? parsedDate : null;
}
