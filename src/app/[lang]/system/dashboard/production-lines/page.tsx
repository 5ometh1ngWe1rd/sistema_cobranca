import { Params } from "next/dist/server/request/params";
import { getServerAuthSession } from "@/lib/auth/options";
import { findSupervisorDashboardData } from "@/lib/data/supervisor-dashboard.data";
import Url from "@/lib/url/url";
import SupervisorHeader from "../components/supervisor-header";
import ProductionLineTable from "../components/production-line-table";

export default async function DashboardProductionLinesPage(props: { params: Promise<Params> }) {
  const url = await Url.create(props);
  const language = await url.getLanguage();
  const session = await getServerAuthSession(language);
  const { productionLines } = await findSupervisorDashboardData(session.currentOrgId);

  return (
    <>
      <SupervisorHeader
        title="Linhas de Produção"
        subtitle="Status, setores, ordens e operadores associados a cada linha"
      />
      <main className="flex-grow p-8">
        <ProductionLineTable productionLines={productionLines} />
      </main>
    </>
  );
}
