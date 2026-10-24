"use client";

import Button from "@/ui/button";

import { Role } from "@prisma/client";
import { ReactNode, useState } from "react";
import { useDictionary } from "@/hooks";

import * as Modal from "@/components/modal";
import * as Popover from "@/ui/popover";
import * as List from "@/ui/list";

export default function UserTableActions(props: {
  children?: ReactNode;
  userId: string;
  username: string;
  userRoles: Array<any>;
}) {
  //Popover of the elipsis icon, more actions, on users table
  const { dictionary } = useDictionary();
  const [open, setOpen] = useState(false);

  const rolesOnly: Role[] = props.userRoles.map((r: any) => (typeof r === "string" ? r : r.role));
  const isBlocked = props.userRoles.some((r: any) => (r && typeof r === "object" ? r.blocked === true : false));

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger asChild>{props.children}</Popover.Trigger>
      <Popover.Content align="end" className="w-full p-0">
        <List.Root className="py-3 [&>*>*]:!size-full [&>*>*]:!rounded-none [&>*>*]:border-0 [&>*>*]:!px-lg [&>*]:h-[30px] [&>*]:overflow-hidden [&>*]:!rounded-none [&>*]:p-[0px]">
          <List.Item>
            <Modal.ManageUserRole userId={props.userId} userName={props.username} userRoles={rolesOnly}>
              <Button className="justify-start" variant="ghost">
                {dictionary.translate("manageRoles")}
              </Button>
            </Modal.ManageUserRole>
          </List.Item>
          <List.Item>
            <Modal.BlockUser userId={props.userId} username={props.username} blocked={isBlocked}>
              <Button className="justify-start" variant="ghost">
                {dictionary.translate(isBlocked ? "unblockUser" : "blockUser")}
              </Button>
            </Modal.BlockUser>
          </List.Item>
          <List.Item>
            <Modal.DeleteUser username={props.username} userId={props.userId}>
              <Button className="justify-start" variant="ghost">
                {dictionary.translate("delete")}
              </Button>
            </Modal.DeleteUser>
          </List.Item>
        </List.Root>
      </Popover.Content>
    </Popover.Root>
  );
}
