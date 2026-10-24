"use client";

import ScrollArea from "@/ui/scroll-area/scroll-area";
import Button from "@/ui/button";

import type { TaskObservation } from "@prisma/client";
import { SquarePenEditIcon, TagsIcon } from "@/ui/icon";
import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { useDictionary } from "@/hooks";

import * as ActionCombobox from "@/components/combobox/action-combobox";
import * as FormContentDialog from "@/components/form-content-dialog";
import * as Modal from "@/ui/modal";

type TaskObservationView = Pick<TaskObservation, "id" | "description" | "taskId" | "operatorId"> & {
  task: { name: string };
  operator: { user: { name: string } };
};

export default function TaskObservations({
  taskObservations,
}: {
  taskObservations: TaskObservationView[];
}) {
  const { dictionary } = useDictionary();
  const [modalOpen, setModalOpen] = useState(true);
  const router = useRouter();
  const taskName = taskObservations[0]?.task.name ?? "";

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
              {taskObservations.map((description) => (
                <ActionCombobox.Option id={description.id} key={description.id}>
                  <ActionCombobox.OptionName>{description.operator.user.name}</ActionCombobox.OptionName>
                  <ActionCombobox.OptionName>{description.description}</ActionCombobox.OptionName>
                  <FormContentDialog.UpdateObservation
                    taskObservationId={description.id}
                    description={description.description}
                    taskId={description.taskId}
                    operatorId={description.operatorId}
                  >
                    <Button
                      variant="ghost"
                      size="icon-md"
                      aria-label={dictionary.translate("edit")}
                    >
                      <SquarePenEditIcon />
                    </Button>
                  </FormContentDialog.UpdateObservation>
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
