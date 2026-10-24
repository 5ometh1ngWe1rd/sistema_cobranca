import { getServerAuthSession } from "@/lib/auth/options";
import { findSupervisorDashboardData } from "@/lib/data/supervisor-dashboard.data";
import Url from "@/lib/url/url";
import { Params } from "next/dist/server/request/params";
import SupervisorDashboard from "./supervisor-dash";

export default async function SupervisorDashboardPage(props: { params: Promise<Params> }) {
  const url = await Url.create(props);
  const language = await url.getLanguage();
  const session = await getServerAuthSession(language);
  const dashboardData = await findSupervisorDashboardData(session.currentOrgId);

  return <SupervisorDashboard {...dashboardData} language={language} />;
}