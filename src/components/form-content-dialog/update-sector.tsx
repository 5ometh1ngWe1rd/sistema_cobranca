"use client";

import { SectorStatus } from "@prisma/client";
import { ActionState } from "@/types/commom.types";
import { updateSector } from "@/lib/actions/sector";
import { useDictionary } from "@/hooks";
import { useActionState } from "react";

import * as Select from "@/ui/select";
import * as Dialog from "@/ui/dialog";
import * as Input from "@/ui/input";
import * as Form from "@/ui/form";
import * as React from "react";

export default function UpdateSector({
  sector,
  children,
}: {
  sector: { id: string; name: string; status: SectorStatus };
  children: React.ReactNode;
}) {
  const [state, submitAction] = useActionState<ActionState, FormData>(updateSector, { bindedData: { sectorId: sector.id } });
  const { dictionary } = useDictionary();
  const initialValues = React.useMemo(() => ({ name: sector.name, status: sector.status }), [sector]);

  React.useEffect(() => {
    return () => {
      if (state?.success) window.location.reload();
    };
  }, [state]);

  const handleOnSuccess = React.useCallback(() => {
    alert(dictionary.translate("sectorUpdated"));
  }, [dictionary]);

  return (
    <Dialog.Root>
      <Dialog.Trigger>{children}</Dialog.Trigger>
      <Dialog.Content>
        <Form.Root action={submitAction} actionState={state} initialValues={initialValues} onSuccess={handleOnSuccess}>
          {({ values, setValues }) => (
            <>
              <Dialog.Title>{dictionary.translate("editSector")}</Dialog.Title>
              <Dialog.Body>
                <Dialog.Description className="hidden" />
                <input type="hidden" name="sectorId" value={sector.id} />
                <Form.Field name="name" serverInvalid>
                  <Form.Label required>{dictionary.translate("name")}</Form.Label>
                  <Form.Control>
                    <Input.Root value={values.name} onChange={(event) => setValues({ ...values, name: event.target.value })}>
                      <Input.Input />
                    </Input.Root>
                  </Form.Control>
                  <Form.Message />
                </Form.Field>
                <Form.Field name="status">
                  <Form.Label>{dictionary.translate("status")}</Form.Label>
                  <Form.Control>
                    <Select.Root
                      value={values.status}
                      onValueChange={(status) => setValues({ ...values, status: status as SectorStatus })}
                    >
                      <Select.Trigger placeholder={dictionary.translate("select")} />
                      <Select.Menu>
                        <Select.MenuGroup>
                          {Object.values(SectorStatus).map((status) => (
                            <Select.Item key={status} value={status}>
                              {dictionary.translate(status)}
                            </Select.Item>
                          ))}
                        </Select.MenuGroup>
                      </Select.Menu>
                    </Select.Root>
                  </Form.Control>
                  <Form.Message />
                </Form.Field>
              </Dialog.Body>
              <Dialog.Footer className="justify-end">
                <Dialog.Close />
                <Form.Submit>{dictionary.translate("edit")}</Form.Submit>
              </Dialog.Footer>
            </>
          )}
        </Form.Root>
      </Dialog.Content>
    </Dialog.Root>
  );
}