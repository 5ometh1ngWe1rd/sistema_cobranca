import HoverCardUserRoles from "@/components/hover-card/user-roles";
import IconButton from "@/ui/icon-button/icon-button";
import StringUtils from "@/lib/utils/strings.utils";
import Dictionary from "@/dictionary/dictionary";
import Url from "@/lib/url/url";
import React from "react";

import { getServerAuthSession } from "@/lib/auth/options";
import { Params } from "next/dist/server/request/params";
import { NextSearchParams } from "@/types/next.types";
import { findUsers } from "@/lib/data/user.data";
import { Language, Role } from "@prisma/client";
import type { Translation } from "@/dictionary/translations/translation.types";
import { EllipsisIcon } from "@/ui/icon";

import * as Popover from "@/components/popover";
import * as Avatar from "@/components/avatar";
import * as Button from "@/components/button";
import * as Badge from "@/ui/badge";
import * as Table from "@/ui/table";
import * as Box from "@/ui/box";

export default async function UserPage(props: { params: Promise<Params>; searchParams: Promise<NextSearchParams> }) {
  const url = await Url.create(props);

  const roleType = (await url.getSearchParamByKey("ROLE_TYPE")) ?? null;
  const search = await url.getSearchParamByKey("SEARCH");
  const language = await url.getLanguage();

  const dictionary = new Dictionary(language);

  const session = await getServerAuthSession();

  const users = await findUsers({ enterpriseId: session.currentOrgId, search });

  return (
    <>
      <Table.Root>
        <Table.Head>
          <Table.Row>
            <Table.SelectCell.Header />
            <Table.HeaderCell className="text-start">{dictionary.translate("user")}</Table.HeaderCell>
            <Table.HeaderCell className="text-start">{dictionary.translate("role")}</Table.HeaderCell>
            <Table.HeaderCell className="text-start">{dictionary.translate("lastAccess")}</Table.HeaderCell>
            <Table.HeaderCell />
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {users
            .filter(({ userRoles }) => {
              if (roleType === null) return true;
              return userRoles.some(({ role }) => role === roleType);
            })
            .map(({ id, name, userRoles, ...restUser }) => {
              const firstRole = userRoles.at(0)?.role;
              const firstRoleText = firstRole && dictionary.translate(firstRole as unknown as keyof Translation);
              const roleText = userRoles.length > 1 ? `${firstRoleText}, + ${userRoles.length - 1}` : firstRoleText;
              const allUserRoles: Role[] = userRoles.map(({ role }) => role);

              return (
                <Table.Row key={id}>
                  <Table.SelectCell.Body />

                  <Table.BodyCell>
                    <Box.Content className="items-center gap-xs">
                      <Avatar.Simple alt="Profile Photo" src={restUser.imageUrl} fallback={name} />
                      <Box.SubContent className="flex-col justify-center">
                        <span className="text-md font-bold">{name}</span>
                        <span className="text-sm">{restUser.email}</span>
                      </Box.SubContent>
                    </Box.Content>
                  </Table.BodyCell>

                  <Table.BodyCell>
                    <HoverCardUserRoles roles={allUserRoles}>
                      <Badge.Text className="bg-primary/10"> {roleText} </Badge.Text>
                    </HoverCardUserRoles>
                  </Table.BodyCell>

                  <Table.BodyCell>
                    <span>
                      {StringUtils.getDateString(restUser.updatedAt, {
                        language: language as Language,
                        monthStyle: "long",
                      })}
                    </span>
                  </Table.BodyCell>

                  <Table.BodyCell>
                    {session.isUserAdmin && (
                      <Popover.UserTableActions username={name} userId={id} userRoles={userRoles}>
                        <IconButton variant="ghost" aria-label="Actions">
                          <EllipsisIcon />
                        </IconButton>
                      </Popover.UserTableActions>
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
