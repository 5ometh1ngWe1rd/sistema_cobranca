import Dictionary from "@/dictionary/dictionary";
import { findSectors } from "@/lib/data/sector.data";
import { findUsers } from "@/lib/data/user.data";
import { getServerAuthSession } from "@/lib/auth/options";
import * as FormContentDialog from "@/components/form-content-dialog";
import * as Modal from "@/components/modal";
import * as Offcanvas from "@/components/offcanvas";
import * as Button from "@/components/button";
import UiButton from "@/ui/button";
import * as Table from "@/ui/table";
import * as Box from "@/ui/box";
import * as React from "react";

import Url from "@/lib/url/url";
import { Params } from "next/dist/server/request/params";
import { NextSearchParams } from "@/types/next.types";

export default async function SectorsPage(props: { params: Promise<Params>; searchParams: Promise<NextSearchParams> }) {
  const url = await Url.create(props);
  const search = await url.getSearchParamByKey("SEARCH");
  const language = await url.getLanguage();
  const dictionary = new Dictionary(language);
  const session = await getServerAuthSession();

  const [sectors, users] = await Promise.all([
    findSectors({ enterpriseId: session.currentOrgId, search }),
    findUsers({ enterpriseId: session.currentOrgId }),
  ]);

  return (
    <>
      <Table.Root>
        <Table.Head>
          <Table.Row>
            <Table.HeaderCell className="text-start">{dictionary.translate("sector")}</Table.HeaderCell>
            <Table.HeaderCell className="text-start">{dictionary.translate("status")}</Table.HeaderCell>
            <Table.HeaderCell className="text-start">{dictionary.translate("members")}</Table.HeaderCell>
            <Table.HeaderCell className="text-start">{dictionary.translate("productionLine")}</Table.HeaderCell>
            <Table.HeaderCell className="text-start">{dictionary.translate("sectorSupervisor")}</Table.HeaderCell>
            <Table.HeaderCell />
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {sectors.map((sector) => {
            const members = Array.from(
              new Map(sector.sectorUsers.map(({ userRole }) => [userRole.user.id, userRole.user])).values()
            );

            return (
              <Table.Row key={sector.id}>
                <Table.BodyCell>
                  <span className="font-semibold">{sector.name}</span>
                </Table.BodyCell>
                <Table.BodyCell>{dictionary.translate(sector.status)}</Table.BodyCell>
                <Table.BodyCell>
                  <Modal.ManageSectorUsers
                    sectorId={sector.id}
                    sectorName={sector.name}
                    users={users.map(({ id, name }) => ({ id, name }))}
                    assignedUserIds={members.map(({ id }) => id)}
                  />
                </Table.BodyCell>
                <Table.BodyCell>{sector._count.productionLineSectors}</Table.BodyCell>
                <Table.BodyCell>{sector.supervisor?.user.name ?? "-"}</Table.BodyCell>
                <Table.BodyCell>
                  {session.isUserAdmin && (
                    <Box.Content className="flex-row justify-end gap-xs">
                      <FormContentDialog.UpdateSector
                        sector={{ id: sector.id, name: sector.name, status: sector.status }}
                      >
                        <UiButton variant="ghost">{dictionary.translate("edit")}</UiButton>
                      </FormContentDialog.UpdateSector>
                      <Modal.DeleteSector sectorId={sector.id} sectorName={sector.name} />
                    </Box.Content>
                  )}
                </Table.BodyCell>
              </Table.Row>
            );
          })}
        </Table.Body>
      </Table.Root>
    </>
  );
}
