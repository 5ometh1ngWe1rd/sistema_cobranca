"use client";

import Button from "@/ui/button";
import { Translation } from "@/dictionary/translations/translation.types";
import { blockOrganizationUser } from "@/lib/actions/user";
import { useCallback, useState } from "react";
import { useDictionary } from "@/hooks";
import * as Modal from "@/ui/modal";
import * as React from "react";

export default function BlockUser({ userId, username, blocked, children }: { userId: string; username: string; blocked: boolean; children: React.ReactNode }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const { dictionary } = useDictionary();

  const handleOnConfirm = useCallback(async () => {
    try {
      setPending(true);
      const formData = new FormData();
      formData.append("userId", userId);
      formData.append("blocked", (!blocked).toString());

      const state = await blockOrganizationUser(null, formData);
      if (state?.error) return alert(dictionary.translate(state?.error as keyof Translation));
      if (state?.success) {
        setModalOpen(false);
        alert(dictionary.translate(blocked ? "userUnblocked" : "userBlocked"));
        return window.location.reload();
      }
    } catch (error) {
      console.error(error);
    } finally {
      setPending(false);
    }
  }, [userId, blocked, dictionary]);

  return (
    <Modal.Root open={modalOpen} onOpenChange={setModalOpen}>
      <Modal.Trigger asChild>{children}</Modal.Trigger>
      <Modal.Content size="sm">
        <Modal.Title>
          <div className="flex flex-col">
            <h3>{blocked ? dictionary.translate("unblockUser") : dictionary.translate("blockUser")}</h3>
            <span className="flex gap-xxs text-md font-normal">{username}</span>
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
