"use client";

import { ActionState } from "@/types/commom.types";
import { createTask } from "@/lib/actions/task";
import { useDictionary } from "@/hooks";
import { useActionState } from "react";

import ScrollArea from "@/ui/scroll-area/scroll-area";

import * as Dialog from "@/ui/dialog";
import * as Input from "@/ui/input";
import * as Form from "@/ui/form";
import * as Select from "@/ui/select";
import * as React from "react";

export type AddTaskProps = {
  orgSubActionId: string;
  taskOptions: { id: string; name: string }[];
  assigneeOptions?: { id: string; name: string }[];
  children?: React.ReactNode;
};

export default function AddTask({ orgSubActionId, taskOptions, assigneeOptions, children }: AddTaskProps) {
  const [state, submitAction] = useActionState<ActionState, FormData>(createTask, null);
  const { dictionary } = useDictionary();

  const initValues = React.useMemo(
    () => ({ taskId: taskOptions.at(0)?.id ?? "", orgSubActionId, assigneeUserId: "" }),
    [orgSubActionId, taskOptions]
  );

  const handleOnSuccess = React.useCallback(() => {
    alert(dictionary.translate("taskCreated"));
    window.location.reload();
  }, [dictionary]);

  return (
    <Dialog.Root>
      <Dialog.Trigger>{children}</Dialog.Trigger>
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
              <Dialog.Title>{dictionary.translate("addTask")}</Dialog.Title>

              <Dialog.Body className="!p-0">
                <ScrollArea className="p-sm">
                  <Dialog.Description className="hidden" />

                  <Form.Field name="taskId">
                    <Form.Label required>{dictionary.translate("task")}</Form.Label>
                    <Form.Control>
                      <Select.Root
                        value={values.taskId}
                        onValueChange={(value) => setValues({ ...values, taskId: value })}
                      >
                        <Select.Trigger placeholder={dictionary.translate("select")} />
                        <Select.Menu>
                          <Select.MenuGroup>
                            <Select.Label>{dictionary.translate("task")}</Select.Label>
                            {taskOptions.map((task) => (
                              <Select.Item value={task.id} key={task.id}>
                                {task.name}
                              </Select.Item>
                            ))}
                          </Select.MenuGroup>
                        </Select.Menu>
                      </Select.Root>
                    </Form.Control>
                    <Form.Message />
                  </Form.Field>

                  <Form.Field name="assigneeUserId">
                    <Form.Label>{dictionary.translate("assignee")}</Form.Label>
                    <Form.Control>
                      <Select.Root
                        value={values.assigneeUserId}
                        onValueChange={(value) => setValues({ ...values, assigneeUserId: value })}
                      >
                        <Select.Trigger placeholder={dictionary.translate("select")} />
                        <Select.Menu>
                          <Select.MenuGroup>
                            <Select.Label>{dictionary.translate("assignee")}</Select.Label>
                            <Select.Item value="">{dictionary.translate("none")}</Select.Item>
                            {(assigneeOptions ?? []).map((user) => (
                              <Select.Item value={user.id} key={user.id}>
                                {user.name}
                              </Select.Item>
                            ))}
                          </Select.MenuGroup>
                        </Select.Menu>
                      </Select.Root>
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
  );
}
