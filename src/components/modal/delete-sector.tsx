"use client";

import Button from "@/ui/button";
import { deleteSector } from "@/lib/actions/sector";
import { Translation } from "@/dictionary/translations/translation.types";
import { useDictionary } from "@/hooks";
import { useState } from "react";

import * as Modal from "@/ui/modal";

export default function DeleteSector({ sectorId, sectorName }: { sectorId: string; sectorName: string }) {
  const { dictionary } = useDictionary();
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);

  const handleDelete = async () => {
    setPending(true);
    try {
      const formData = new FormData();
      formData.set("sectorId", sectorId);
      const result = await deleteSector(null, formData);
      if (result?.error) {
        alert(dictionary.translate(result.error as keyof Translation));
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
        <Button variant="ghost">{dictionary.translate("delete")}</Button>
      </Modal.Trigger>
      <Modal.Content size="sm">
        <Modal.Title>{dictionary.translate("deleteSector")}: {sectorName}?</Modal.Title>
        <Modal.Description className="hidden" />
        <Modal.Footer className="justify-end">
          <Modal.Cancel />
          <Button onClick={handleDelete} animate={pending} variant="ghost" aria-label="Confirm">
            {dictionary.translate("confirm")}
          </Button>
        </Modal.Footer>
      </Modal.Content>
    </Modal.Root>
  );
}