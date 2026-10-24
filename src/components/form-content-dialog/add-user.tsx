"use client";

import { Role } from "@prisma/client";
import { ActionState } from "@/types/commom.types";
import { createUser } from "@/lib/actions/user";
import { useDictionary } from "@/hooks";
import { useActionState } from "react";

import ScrollArea from "@/ui/scroll-area/scroll-area";

import * as Select from "@/ui/select";
import * as Dialog from "@/ui/dialog";
import * as Input from "@/ui/input";
import * as Form from "@/ui/form";
import * as React from "react";

export default function AddUser() {
  const [state, submitAction] = useActionState<ActionState, FormData>(createUser, null);
  const { dictionary } = useDictionary();

  const initValues = React.useMemo<{ name: string; email: string; role: Role }>(
    () => ({ name: "", email: "", role: Role.OPERATOR }),
    []
  );
  const name = dictionary.translate("name");

  React.useEffect(() => {
    return () => {
      if (state?.success) return window.location.reload();
    };
  }, [state]);

  const handleOnSuccess = React.useCallback(() => {
    alert(dictionary.translate("userCreated"));
  }, [dictionary]);

  return (
    <>
      <Form.Root
        className="h-full !gap-0"
        initialValues={initValues}
        action={submitAction}
        actionState={state}
        onSuccess={handleOnSuccess}
      >
        {({ values, setValues }) => (
          <>
            <Dialog.Title>{dictionary.translate("addUser")}</Dialog.Title>

            <Dialog.Body className="!p-0">
              <ScrollArea className="p-sm">
                <Dialog.Description className="hidden" />

                <Form.Field name="name" serverInvalid>
                  <Form.Label required>{name}</Form.Label>
                  <Form.Control>
                    <Input.Root value={values.name} onChange={(e) => setValues({ ...values, name: e.target.value })}>
                      <Input.Input placeholder={name} />
                    </Input.Root>
                  </Form.Control>
                  <Form.Message />
                </Form.Field>

                <Form.Field name="email">
                  <Form.Label required>{dictionary.translate("email")}</Form.Label>
                  <Form.Control>
                    <Input.Root
                      value={values["email"]}
                      onChange={(e) => setValues({ ...values, email: e.target.value })}
                    >
                      <Input.Input placeholder="E-mail" />
                    </Input.Root>
                  </Form.Control>
                  <Form.Message />
                </Form.Field>

                <Form.Field name="role">
                  <Form.Label required>{dictionary.translate("role")}</Form.Label>
                  <Form.Control>
                    <Select.Root
                      value={values["role"]}
                      onValueChange={(value) => setValues({ ...values, role: value as Role })}
                    >
                      <Select.Trigger placeholder={dictionary.translate("select")} />
                      <Select.Menu>
                        <Select.MenuGroup>
                          <Select.Label>{dictionary.translate("role")}</Select.Label>
                          {Object.values(Role).map((roleType) => (
                            <Select.Item value={roleType} key={roleType}>
                              {dictionary.translate(roleType)}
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
    </>
  );
}
