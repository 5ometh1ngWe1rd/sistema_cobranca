"use client";

import Separator from "@/ui/separator/separator";
import Button from "@/ui/button";

import { CircleHelpIcon, LogOutIcon, SettingsIcon } from "@/ui/icon";
import { signOut } from "next-auth/react";
import { useDictionary } from "@/hooks";
import { ReactNode, useState } from "react";

import * as FormContentDialog from "@/components/form-content-dialog";
import * as Popover from "@/ui/popover";
import * as List from "@/ui/list";
import * as Box from "@/ui/box";

export type ProfileProps = {
  userId: string;
  orgId: string;
  userName: string;
  email: string;
  onProfileUpdated: (profile: { userName: string; email: string }) => void;
  children?: ReactNode;
};

export default function Profile(props: ProfileProps) {
  //Popover to manage the Logged User profile
  const { dictionary, language } = useDictionary();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isEditUserOpen, setIsEditUserOpen] = useState(false);

  return (
    <>
      <Popover.Root open={isProfileOpen} onOpenChange={setIsProfileOpen}>
        <Popover.Trigger>{props.children}</Popover.Trigger>
        <Popover.Content
          className="mt-1 w-[20rem] bg-background px-0 py-sm shadow-lg"
          onClick={(e) => e.stopPropagation()}
        >
          <Box.Header className="items-center gap-x-xs px-sm text-md">
            <span className="font-bold">{props.userName}</span>
          </Box.Header>
          <Separator className="mt-xs" />

          <List.Root className="gap-xxs pt-sm [&>*>*]:h-[2rem] [&>*>*]:w-full [&>*>*]:justify-start [&>*>*]:!rounded-none [&>*>*]:border-0 [&>*]:!p-0">
            <List.Item>
              <Button
                variant="ghost"
                type="button"
                onClick={() => {
                  setIsProfileOpen(false);
                  window.setTimeout(() => setIsEditUserOpen(true), 0);
                }}
              >
                <SettingsIcon />
                <span>{dictionary.translate("editUser")}</span>
              </Button>
            </List.Item>
            <List.Item>
              <Button variant="ghost">
                <CircleHelpIcon />
                <span>{dictionary.translate("helpCenter")}</span>
              </Button>
            </List.Item>
            <Separator className="mt-xs" />
            <List.Item>
              <Button variant="ghost" onClick={() => signOut({ callbackUrl: `/${language}/signin` })}>
                <LogOutIcon />
                <span>{dictionary.translate("logout")}</span>
              </Button>
            </List.Item>
          </List.Root>
        </Popover.Content>
      </Popover.Root>

      <FormContentDialog.UpdateUser
        userId={props.userId}
        orgId={props.orgId}
        userName={props.userName}
        email={props.email}
        open={isEditUserOpen}
        onOpenChange={setIsEditUserOpen}
        onProfileUpdated={props.onProfileUpdated}
      />
    </>
  );
}
