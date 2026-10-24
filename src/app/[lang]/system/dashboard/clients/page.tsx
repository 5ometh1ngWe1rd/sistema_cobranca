import { Params } from "next/dist/server/request/params";
import { getServerAuthSession } from "@/lib/auth/options";
import { findDashboardClients } from "@/lib/data/client.data";
import Url from "@/lib/url/url";
import ClientTable from "../components/client-table";
import SupervisorHeader from "../components/supervisor-header";

export default async function DashboardClientsPage(props: { params: Promise<Params> }) {
  const url = await Url.create(props);
  const language = await url.getLanguage();
  const session = await getServerAuthSession(language);
  const clients = await findDashboardClients(session.currentOrgId);

  return (
    <>
      <SupervisorHeader title="Clientes" subtitle="Clientes cadastrados na organização" />
      <main className="flex-grow p-8">
        <ClientTable clients={clients} />
      </main>
    </>
  );
}
