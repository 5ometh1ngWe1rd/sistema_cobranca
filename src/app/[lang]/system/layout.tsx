import { getServerAuthSession } from "@/lib/auth/options";
import { findUniqueEnterprise } from "@/lib/data/enterprise.data";
import Url from "@/lib/url/url";
import { ACCEPT_DIALOG_SECTION_ID } from "@/ui/dialog/dialog.types";
import { Params } from "next/dist/server/request/params";
import { ReactNode } from "react";

import * as Box from "@/ui/box";
import SupervisorSidebar from "./dashboard/components/supervisor-sidebar";
import packageJson from "../../../../package.json";

export default async function SystemLayout(props: { params: Promise<Params>; children: ReactNode }) {
  const url = await Url.create(props);
  const language = await url.getLanguage();
  const session = await getServerAuthSession(language);
  const enterprise = await findUniqueEnterprise({ enterpriseId: session.currentOrgId });

  if (!enterprise) {
    throw new Error("The current organization could not be found.");
  }

  const userRoles = session.user.roles
    .filter((userRole) => userRole.enterpriseId === session.currentOrgId)
    .map((userRole) => userRole.role);

  return (
    <Box.Content className="size-full flex-col" id={ACCEPT_DIALOG_SECTION_ID}>
      <Box.Body className="h-auto min-h-0 flex-1 flex-row overflow-hidden">
        <div className="flex h-full min-h-0 w-full overflow-hidden bg-primary-background font-sans text-foreground">
          <SupervisorSidebar
            enterpriseName={enterprise.name}
            enterpriseImageUrl={enterprise.imageUrl}
            userName={session.user.name}
            userRoles={userRoles}
            isUserAdmin={session.isUserAdmin}
          />
          <div className="flex h-full min-w-0 flex-1 flex-col overflow-hidden">
            <main className="flex min-h-0 flex-1 flex-col overflow-y-auto">{props.children}</main>
            <Box.Footer className="justify-end border-t border-neutral bg-background px-lg pt-sm text-xs text-neutral-foreground">
              Versão {packageJson.version}
            </Box.Footer>
          </div>
        </div>
      </Box.Body>
    </Box.Content>
  );
}
