"use client";

import { updateSectorUsers } from "@/lib/actions/sector";
import FormDataConverter from "@/lib/utils/form-data-extended.utils";
import { ActionState } from "@/types/commom.types";
import { useDictionary } from "@/hooks";
import Button from "@/ui/button";
import { useState } from "react";

import * as Modal from "@/ui/modal";

type UserOption = { id: string; name: string };

export default function ManageSectorUsers({
  sectorId,
  sectorName,
  users,
  assignedUserIds,
}: {
  sectorId: string;
  sectorName: string;
  users: UserOption[];
  assignedUserIds: string[];
}) {
  const { dictionary } = useDictionary();
  const [selectedUserIds, setSelectedUserIds] = useState(() => new Set(assignedUserIds));
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);

  const toggleUser = (userId: string) => {
    setSelectedUserIds((current) => {
      const next = new Set(current);
      if (next.has(userId)) next.delete(userId);
      else next.add(userId);
      return next;
    });
  };

  const saveUsers = async () => {
    setPending(true);
    try {
      const formData = FormDataConverter.fromRecord({ sectorId, userIds: [...selectedUserIds] });
      const result = await updateSectorUsers(null as ActionState, formData);
      if (result?.error) {
        alert(dictionary.translate(result.error as never));
        return;
      }
      setOpen(false);
      window.location.reload();
    } finally {
      setPending(false);
    }
  };

  return (
    <Modal.Root open={open} onOpenChange={setOpen}>
      <Modal.Trigger>
        <Button variant="ghost">{dictionary.translate("members")}: {assignedUserIds.length}</Button>
      </Modal.Trigger>
      <Modal.Content size="md">
        <Modal.Title>{sectorName} - {dictionary.translate("users")}</Modal.Title>
        <Modal.Description className="hidden" />
        <Modal.Body className="max-h-[60vh] overflow-y-auto">
          {users.map((user) => (
            <label key={user.id} className="flex items-center gap-sm border-b border-border py-sm">
              <input
                type="checkbox"
                checked={selectedUserIds.has(user.id)}
                onChange={() => toggleUser(user.id)}
              />
              <span>{user.name}</span>
            </label>
          ))}
        </Modal.Body>
        <Modal.Footer className="justify-end">
          <Modal.Cancel />
          <Button onClick={saveUsers} animate={pending} variant="primary" aria-label="Confirm">
            {dictionary.translate("confirm")}
          </Button>
        </Modal.Footer>
      </Modal.Content>
    </Modal.Root>
  );
}