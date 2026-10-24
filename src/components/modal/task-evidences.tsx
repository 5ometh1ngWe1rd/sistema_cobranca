"use client";

import ScrollArea from "@/ui/scroll-area/scroll-area";

import { useCallback, useState } from "react";

import { useRouter } from "next/navigation";
import { useDictionary } from "@/hooks";
import { TagsIcon } from "@/ui/icon";

import * as ActionCombobox from "@/components/combobox/action-combobox";
import * as Modal from "@/ui/modal";

type TaskEvidenceView = {
  id: string;
  name: string;
  uploadedAt: Date;
  task?: { name: string };
  filesUrls?: string[];
};

export default function TaskEvidences({ taskEvidence }: { taskEvidence: TaskEvidenceView[] }) {
  const { dictionary } = useDictionary();
  const [modalOpen, setModalOpen] = useState(true);
  const router = useRouter();

  const taskName = taskEvidence[0]?.task?.name ?? "";

  const handleOnOpenChange = useCallback(
    (open: boolean) => {
      setModalOpen(open);
      if (!open) {
        return setTimeout(() => router.back(), 150);
      }
    },
    [router]
  );

  return (
    <Modal.Root onOpenChange={handleOnOpenChange} open={modalOpen}>
      <Modal.Content size="lg">
        <Modal.Title>
          <div className="flex-col">
            <h3>{dictionary.translate("seeAllObservations")}</h3>
            <span className="flex gap-xxs text-md font-normal">
              <TagsIcon />
              {taskName}
            </span>
          </div>
        </Modal.Title>
        <Modal.Body className="flex-row justify-center !gap-lg !p-lg">
          <Modal.Description className="hidden" />
          <ScrollArea className="px-sm">
            <ActionCombobox.OptionList placeholder={dictionary.translate("findObservations")}>
              {taskEvidence.map((evidence) => (
                <ActionCombobox.Option id={evidence.id} key={evidence.id}>
                  <ActionCombobox.OptionName>{evidence.name}</ActionCombobox.OptionName>
                  <ActionCombobox.OptionName>{evidence.uploadedAt.toLocaleString()}</ActionCombobox.OptionName>
                </ActionCombobox.Option>
              ))}
            </ActionCombobox.OptionList>
          </ScrollArea>
        </Modal.Body>
        <Modal.Footer className="justify-end">
          <Modal.Close />
        </Modal.Footer>
      </Modal.Content>
    </Modal.Root>
  );
}
