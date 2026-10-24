import { Params } from "next/dist/server/request/params";
import { getServerAuthSession } from "@/lib/auth/options";
import { findDashboardProductionOrders } from "@/lib/data/production-order.data";
import Url from "@/lib/url/url";
import ProductionOrderTable from "../components/production-order-table";
import SupervisorHeader from "../components/supervisor-header";

export default async function DashboardProductionOrdersPage(props: { params: Promise<Params> }) {
  const url = await Url.create(props);
  const language = await url.getLanguage();
  const session = await getServerAuthSession(language);
  const productionOrders = await findDashboardProductionOrders(session.currentOrgId);

  return (
    <>
      <SupervisorHeader
        title="Ordens de Produção"
        subtitle="Ordens de produção cadastradas na organização"
      />
      <main className="flex-grow p-8">
        <ProductionOrderTable productionOrders={productionOrders} language={language} />
      </main>
    </>
  );
}
