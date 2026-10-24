"use client";

import { usePathname } from "next/navigation";
import { ReactNode } from "react";

import AddSector from "@/components/form-content-dialog/add-sector";
import AddUser from "@/components/form-content-dialog/add-user";

import * as Dialog from "@/ui/dialog";

export default function AddTeam(props: { children?: ReactNode }) {
  const pathname = usePathname();
  const isSectorRoute = pathname.includes("/sectors");

  return (
    <Dialog.Root>
      <Dialog.Trigger>{props.children}</Dialog.Trigger>
      <Dialog.Content>{isSectorRoute ? <AddSector /> : <AddUser />}</Dialog.Content>
    </Dialog.Root>
  );
}
