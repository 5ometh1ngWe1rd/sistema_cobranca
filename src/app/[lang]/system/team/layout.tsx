import Dictionary from "@/dictionary/dictionary";
import ScrollArea from "@/ui/scroll-area/scroll-area";
import Router from "@/lib/router";
import Url from "@/lib/url/url";

import { TeamCardSearchInput } from "@/components/input-search";
import { getServerAuthSession } from "@/lib/auth/options";
import { Params } from "next/dist/server/request/params";
import { NextSearchParams } from "@/types/next.types";
import { ReactNode } from "react";

import * as Offcanvas from "@/components/offcanvas";
import * as Filter from "@/components/filter";
import * as Button from "@/components/button";
import * as Card from "@/ui/card";
import * as Box from "@/ui/box";
import * as Tab from "@/ui/tab";
import SupervisorHeader from "../dashboard/components/supervisor-header";

export default async function TeamLayout(props: {
  params: Promise<Params>;
  searchParams: Promise<NextSearchParams>;
  children: ReactNode;
  modals: ReactNode;
}) {
  const url = await Url.create(props);

  const language = await url.getLanguage();
  const dictionary = new Dictionary(language);

  const session = await getServerAuthSession();

  const usersRoute = Router.getUsersPathname(language);
  const sectorsRoute = Router.getSectorsPathname(language);
  return (
    <div className="flex h-full min-h-0 flex-col">
      <SupervisorHeader
        title={dictionary.translate("team")}
        subtitle="Gerencie usuários e setores da organização"
      />

      <Box.Content className="min-h-0 flex-1 p-lg">
        <Card.Root className="size-full gap-md rounded-lg py-lg">
          <Card.Header className="gap-[20svw] px-lg font-normal">
            <Box.Content className="size-[max-content] shrink-0">
              <Tab.Root>
                <Tab.List>
                  <Tab.Trigger value="users" to={usersRoute}>
                    {dictionary.translate("users")}
                  </Tab.Trigger>
                  <Tab.Trigger value="sectors" to={sectorsRoute}>
                    {dictionary.translate("sectors")}
                  </Tab.Trigger>
                </Tab.List>
              </Tab.Root>
            </Box.Content>

            <Box.Content className="h-[max-content] w-full gap-xs">
              <TeamCardSearchInput />

              <Filter.FilterRole />

              {session.isUserAdmin && (
                <Offcanvas.AddTeam>
                  <Button.AddTeam variant="primary" />
                </Offcanvas.AddTeam>
              )}
            </Box.Content>
          </Card.Header>

          <Card.Body>
            <ScrollArea className="px-lg">{props.children}</ScrollArea>
          </Card.Body>
        </Card.Root>
      </Box.Content>
    </div>
  );
}
