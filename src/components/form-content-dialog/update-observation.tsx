"use client";

import ScrollArea from "@/ui/scroll-area/scroll-area";

import { updateTaskObservation } from "@/lib/actions/task";
import { useDictionary } from "@/hooks";
import { useActionState } from "react";

import * as Dialog from "@/ui/dialog";
import * as Input from "@/ui/input";
import * as Form from "@/ui/form";
import * as React from "react";

export default function UpdateObservation({
  description,
  taskObservationId,
  taskId,
  operatorId,
  ...restProps
}: {
  children?: React.JSX.Element;
  description: string;
  taskObservationId: string;
  taskId: string;
  operatorId: string;
}) {
  const [state, submitAction] = useActionState(updateTaskObservation, {
    bindedData: { taskObservationId, taskId, operatorId },
  });
  const [open, setOpen] = React.useState(false);

  const { dictionary } = useDictionary();
  const observation = dictionary.translate("observation");

  const initValues = React.useMemo(() => ({ description }), [description]);

  const handleOnSuccess = React.useCallback(() => {
    alert(dictionary.translate("TaskObservationUpdated"));
    setOpen(false);
    return window.location.reload();
  }, [dictionary]);

  return (
    <>
      <Dialog.Root onOpenChange={setOpen} open={open}>
        <Dialog.Trigger>{restProps.children}</Dialog.Trigger>
        <Dialog.Content>
          <Form.Root
            className="h-full !gap-0"
            initialValues={initValues}
            action={submitAction}
            actionState={state}
            onSuccess={handleOnSuccess}
          >
            {({ values, setValues }) => (
              <>
                <Dialog.Title>{dictionary.translate("editTaskObservation")}</Dialog.Title>
                
                <Dialog.Body className="!p-0">
                  <ScrollArea className="p-sm">
                    <Dialog.Description className="hidden" />
                    <input type="hidden" name="taskObservationId" value={taskObservationId} />

                    <Form.Field name="description" serverInvalid>
                      <Form.Label required>{observation}</Form.Label>
                      <Form.Control>
                        <Input.Root
                          value={values.description}
                          onChange={(e) => setValues({ ...values, description: e.target.value })}
                        >
                          <Input.Input placeholder={observation} />
                        </Input.Root>
                      </Form.Control>
                      <Form.Message />
                    </Form.Field>
                  </ScrollArea>
                </Dialog.Body>
                <Dialog.Footer className="justify-end">
                  <Dialog.Close>
                    <Form.Reset />
                  </Dialog.Close>
                  <Form.Submit>{dictionary.translate("edit")}</Form.Submit>
                </Dialog.Footer>
              </>
            )}
          </Form.Root>
        </Dialog.Content>
      </Dialog.Root>
    </>
  );
}
