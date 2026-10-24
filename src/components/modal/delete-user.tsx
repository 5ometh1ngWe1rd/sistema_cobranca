"use client";

import Button from "@/ui/button";

import { Translation } from "@/dictionary/translations/translation.types";
import { deleteOrganizationUserRoles } from "@/lib/actions/user";
import { useCallback, useState } from "react";
import { useDictionary } from "@/hooks";
import { UserIcon } from "@/ui/icon";

import * as Modal from "@/ui/modal";
import * as React from "react";

export default function DeleteUser({
  userId,
  ...restProps
}: {
  children: React.ReactNode;
  userId: string;
  username: string;
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const { dictionary } = useDictionary();

  const handleOnConfirm = useCallback(async () => {
    try {
      setPending(true);
      const formData = new FormData();

      formData.append("userId", userId);

      const stateUpdate = await deleteOrganizationUserRoles(null, formData);
      if (stateUpdate?.error) return alert(dictionary.translate(stateUpdate?.error as keyof Translation));
      if (stateUpdate?.success) {
        setModalOpen(false);
        return window.location.reload();
      }
    } catch (error) {
      console.log(error);
    } finally {
      setPending(false);
    }
  }, [userId, dictionary]);

  return (
    <Modal.Root onOpenChange={setModalOpen} open={modalOpen}>
      <Modal.Trigger asChild>{restProps.children}</Modal.Trigger>
      <Modal.Content size="sm">
        <Modal.Title>
          <div className="flex flex-col">
            <h3>{dictionary.translate("deleteUser")}?</h3>
            <span className="flex gap-xxs text-md font-normal">
              <UserIcon /> {restProps.username}
            </span>
          </div>
        </Modal.Title>
        <Modal.Description className="hidden" />
        <Modal.Footer className="justify-end">
          <Modal.Cancel />
          <Button onClick={handleOnConfirm} animate={pending} variant="ghost" aria-label="Confirm">
            {dictionary.translate("confirm")}
          </Button>
        </Modal.Footer>
      </Modal.Content>
    </Modal.Root>
  );
}
