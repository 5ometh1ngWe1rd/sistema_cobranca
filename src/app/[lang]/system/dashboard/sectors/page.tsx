import { Params } from "next/dist/server/request/params";
import { getServerAuthSession } from "@/lib/auth/options";
import { findSupervisorDashboardData } from "@/lib/data/supervisor-dashboard.data";
import Url from "@/lib/url/url";
import SupervisorHeader from "../components/supervisor-header";
import SectorSummary from "../components/sector-summary";

export default async function DashboardSectorsPage(props: { params: Promise<Params> }) {
  const url = await Url.create(props);
  const language = await url.getLanguage();
  const session = await getServerAuthSession(language);
  const { sectors } = await findSupervisorDashboardData(session.currentOrgId);

  return (
    <>
      <SupervisorHeader title="Setores" subtitle="Resumo dos setores cadastrados na organização" />
      <main className="flex-grow p-8">
        <SectorSummary sectors={sectors} />
      </main>
    </>
  );
}
