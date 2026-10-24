"use client";

import { addTaskObservation } from "@/lib/actions/task";
import { ActionState } from "@/types/commom.types";
import { useDictionary } from "@/hooks";
import { useActionState } from "react";

import ScrollArea from "@/ui/scroll-area/scroll-area";

import * as Dialog from "@/ui/dialog";
import * as Input from "@/ui/input";
import * as Form from "@/ui/form";
import * as React from "react";

export default function AddObservation({
  operatorId,
  taskId,
  ...restProps
}: {
  operatorId: string;
  taskId: string;
  taskName: string;
  userName: string;
  children?: React.ReactNode;
}) {
  const [state, submitAction] = useActionState(addTaskObservation, null);
  const { dictionary } = useDictionary();

  const initValues = React.useMemo(() => ({ description: "" }), []);

  React.useEffect(() => {
    return () => {
      if (state?.success) return window.location.reload();
    };
  }, [state]);

  const handleOnSuccess = React.useCallback(() => {
    alert(dictionary.translate("observationCreated"));
  }, [dictionary]);

  return (
    <>
      <Dialog.Root>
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
                <Dialog.Title>{dictionary.translate("addObservation")}</Dialog.Title>

                <Dialog.Body className="!p-0">
                  <ScrollArea className="gap-md p-sm">
                    <Dialog.Description className="hidden" />
                    <input type="hidden" name="taskId" value={taskId} />
                    <input type="hidden" name="operatorId" value={operatorId} />

                    <Form.Field name="description">
                      <Form.Label required>{dictionary.translate("observation")}</Form.Label>
                      <Form.Control>
                        <Input.Root
                          value={values["description"]}
                          onChange={(e) => setValues({ ...values, description: e.target.value })}
                        >
                          <Input.Input placeholder="Ex: Observa..." />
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
                  <Form.Submit>{dictionary.translate("add")}</Form.Submit>
                </Dialog.Footer>
              </>
            )}
          </Form.Root>
        </Dialog.Content>
      </Dialog.Root>
    </>
  );
}
