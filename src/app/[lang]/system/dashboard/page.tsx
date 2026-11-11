import { getServerAuthSession } from "@/lib/auth/options";
import { findBusinessDashboardTodayTasks } from "@/lib/data/business-management.data";
import Url from "@/lib/url/url";
import { Params } from "next/dist/server/request/params";
import DashboardHome from "./components/dashboard-home";

export default async function SupervisorDashboardPage(props: { params: Promise<Params> }) {
  const url = await Url.create(props);
  const language = await url.getLanguage();
  const session = await getServerAuthSession(language);
  const today = new Date();
  const tasks = await findBusinessDashboardTodayTasks(session.currentOrgId, today);

  return <DashboardHome language={language} today={today} tasks={tasks} />;
}