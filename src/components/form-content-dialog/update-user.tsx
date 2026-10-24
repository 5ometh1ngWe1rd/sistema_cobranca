"use client";

import ScrollArea from "@/ui/scroll-area/scroll-area";

import { updateUser } from "@/lib/actions/user";
import { useDictionary } from "@/hooks";
import { useActionState } from "react";

import * as Dialog from "@/ui/dialog";
import * as Input from "@/ui/input";
import * as Form from "@/ui/form";
import * as React from "react";

export default function UpdateUser({
  userId,
  orgId,
  userName,
  email,
  open,
  onOpenChange,
  onProfileUpdated,
}: {
  userName: string;
  userId: string;
  orgId: string;
  email: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onProfileUpdated: (profile: { userName: string; email: string }) => void;
}) {
  const [state, submitAction] = useActionState(updateUser, { bindedData: { userId, orgId } });
  const { dictionary } = useDictionary();
  const profileValues = React.useRef({ userName, email });

  const initValues = React.useMemo(() => ({ userName, email }), [userName, email]);
  const name = dictionary.translate("name");

  const handleOnSuccess = React.useCallback(() => {
    onProfileUpdated(profileValues.current);
    onOpenChange(false);
    alert(dictionary.translate("userUpdated"));
  }, [dictionary, onOpenChange, onProfileUpdated]);

  const handleOnUnchanged = React.useCallback(() => {
    onOpenChange(false);
  }, [onOpenChange]);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Content>
        <Form.Root
          className="h-full !gap-0"
          initialValues={initValues}
          action={submitAction}
          actionState={state}
          onSuccess={handleOnSuccess}
          onUnchanged={handleOnUnchanged}
        >
          {({ values, setValues }) => (
            <>
              <Dialog.Title>{dictionary.translate("editUser")}</Dialog.Title>

              <Dialog.Body className="!p-0">
                <ScrollArea className="p-sm">
                  <Dialog.Description className="hidden" />

                  <Form.Field name="name" serverInvalid>
                    <Form.Label required>{name}</Form.Label>
                    <Form.Control>
                      <Input.Root
                        name="name"
                        value={values["userName"]}
                        onChange={(e) => {
                          profileValues.current = { ...profileValues.current, userName: e.target.value };
                          setValues({ ...values, userName: e.target.value });
                        }}
                      >
                        <Input.Input placeholder={name} />
                      </Input.Root>
                    </Form.Control>
                    <Form.Message />
                  </Form.Field>

                  <Form.Field name="email">
                    <Form.Label required>{dictionary.translate("email")}</Form.Label>
                    <Form.Control>
                      <Input.Root
                        name="email"
                        value={values["email"]}
                        onChange={(e) => {
                          profileValues.current = { ...profileValues.current, email: e.target.value };
                          setValues({ ...values, email: e.target.value });
                        }}
                      >
                        <Input.Input placeholder="E-mail" />
                      </Input.Root>
                    </Form.Control>
                    <Form.Message />
                  </Form.Field>
                  <input type="hidden" name="userId" value={userId} />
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
  );
}
