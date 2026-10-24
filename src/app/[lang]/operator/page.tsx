import { getServerAuthSession } from "@/lib/auth/options";
import { findUniqueEnterprise } from "@/lib/data/enterprise.data";
import { findOperatorTasks } from "@/lib/data/operator.data";
import OperatorPanel from "./operator-panel";
import { Params } from "next/dist/server/request/params";
import Url from "@/lib/url/url";

export default async function OperatorPage(props: { params: Promise<Params> }) {
  const url = await Url.create(props);
  const language = await url.getLanguage();
  const [tasks, session] = await Promise.all([
    findOperatorTasks(language),
    getServerAuthSession(language),
  ]);
  const enterprise = await findUniqueEnterprise({ enterpriseId: session.currentOrgId });

  return (
    <OperatorPanel
      initialTasks={tasks}
      organization={{
        name: enterprise?.name ?? "Linha de Produção",
        imageUrl: enterprise?.imageUrl,
      }}
      profile={{
        userName: session.user.name,
        userId: session.user.id,
        orgId: session.currentOrgId,
        email: session.user.email,
        srcProfileImage: session.user.image,
      }}
    />
  );
}