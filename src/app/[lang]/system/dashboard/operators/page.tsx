import { Role } from "@prisma/client";
import { Params } from "next/dist/server/request/params";
import { getServerAuthSession } from "@/lib/auth/options";
import { findUsers } from "@/lib/data/user.data";
import Url from "@/lib/url/url";
import OperatorTable from "../components/operator-table";
import SupervisorHeader from "../components/supervisor-header";

export default async function DashboardOperatorsPage(props: { params: Promise<Params> }) {
  const url = await Url.create(props);
  const language = await url.getLanguage();
  const session = await getServerAuthSession(language);
  const operators = await findUsers({
    enterpriseId: session.currentOrgId,
    role: Role.OPERATOR,
  });

  return (
    <>
      <SupervisorHeader title="Operadores" subtitle="Operadores ativos da organização" />
      <main className="flex-grow p-8">
        <OperatorTable operators={operators} />
      </main>
    </>
  );
}
