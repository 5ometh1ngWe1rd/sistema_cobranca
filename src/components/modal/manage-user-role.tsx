"use client";

import ScrollArea from "@/ui/scroll-area/scroll-area";
import KnownError from "@/lib/error/known-error";
import Button from "@/ui/button";

import { ArrowLeftIcon, ArrowRightLeftIcon, CloseIcon, UserIcon } from "@/ui/icon";
import { Translation } from "@/dictionary/translations/translation.types";
import { useCallback, useEffect, useState } from "react";
import { updateUserRoles } from "@/lib/actions/user";
import { useDictionary } from "@/hooks";
import { Role } from "@prisma/client";

import * as ActionCombobox from "@/components/combobox/action-combobox";
import * as Modal from "@/ui/modal";
import * as Card from "@/ui/card";
import * as React from "react";

export default function ManageUserRole({
  userId,
  userName,
  userRoles,
  ...restProps
}: {
  children?: React.ReactNode;
  userName: string;
  userId: string;
  userRoles: Role[];
}) {
  const { dictionary } = useDictionary();
  const [linkedRoles, setLinkedRoles] = useState(userRoles);
  const [otherRoles, setOtherRoles] = useState<Role[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    const otherRoles = Object.values(Role).filter((role) => !userRoles.includes(role));
    setOtherRoles(otherRoles);
  }, [userRoles]);

  const handleOnConfirm = useCallback(async () => {
    try {
      setPending(true);
      const formData = new FormData();
      if (linkedRoles.length < 1) {
        return alert(dictionary.translate("atLeastARoleIsRequiredForUserOrDeleteTheUser" as keyof Translation));
      }
      formData.append("userId", userId);
      linkedRoles.forEach((role) => formData.append("roles[]", role));

      const stateUpdate = await updateUserRoles(null, formData);
      if (stateUpdate?.error) return alert(dictionary.translate(stateUpdate?.error as keyof Translation));
      if (stateUpdate?.success) {
        setModalOpen(false);
        return window.location.reload();
      }
    } catch (error) {
      alert(error);
    } finally {
      setPending(false);
    }
  }, [linkedRoles, userId, dictionary]);

  const handleOnAddOtherRole = useCallback((roles: Role) => {
    setLinkedRoles((prev) => [...prev, roles]);
    setOtherRoles((prev) => prev.filter((role) => role !== roles));
  }, []);

  const handleOnRemoveLinkedRole = useCallback((roles: Role) => {
    setLinkedRoles((prev) => prev.filter((role) => role !== roles));
    setOtherRoles((prev) => [...prev, roles]);
  }, []);

  return (
    <Modal.Root onOpenChange={setModalOpen} open={modalOpen}>
      <Modal.Trigger>{restProps.children}</Modal.Trigger>
      <Modal.Content size="lg">
        <Modal.Title>
          <div className="flex flex-col">
            <h3>{dictionary.translate("manageRoles")}</h3>
            <span className="flex gap-xxs text-md font-normal">
              <UserIcon /> {userName}
            </span>
          </div>
        </Modal.Title>
        <Modal.Body className="flex-row justify-center !gap-lg !p-lg">
          <Modal.Description className="hidden" />
          <CardGroups
            icon="close"
            roles={linkedRoles}
            onClick={handleOnRemoveLinkedRole}
            title={dictionary.translate("linkedRoles")}
          />
          <ArrowRightLeftIcon className="self-center" />
          <CardGroups roles={otherRoles} onClick={handleOnAddOtherRole} title={dictionary.translate("otherRoles")} />
        </Modal.Body>
        <Modal.Footer className="justify-end">
          <Modal.Cancel />
          <Button onClick={handleOnConfirm} animate={pending} variant="primary" aria-label="Confirm">
            {dictionary.translate("confirm")}
          </Button>
        </Modal.Footer>
      </Modal.Content>
    </Modal.Root>
  );
}

type CardGroupProps = {
  title?: string;
  roles: Role[];
  icon?: "close" | "arrow-left";
  onClick?: (role: Role) => void;
};

function CardGroups({ onClick, ...restProps }: CardGroupProps) {
  const { dictionary } = useDictionary();

  const handleOnClick = useCallback(
    (role: Role) => {
      if (!onClick) return;
      onClick(role);
    },
    [onClick]
  );

  return (
    <Card.Root className="gap-xs rounded-sm border py-sm">
      <Card.Header className="px-sm text-md">{restProps.title}</Card.Header>
      <Card.Body>
        <ScrollArea className="px-sm">
          <ActionCombobox.OptionList placeholder={dictionary.translate("findRole")}>
            {restProps.roles.map((role) => (
              <ActionCombobox.Option id={role} key={role}>
                <ActionCombobox.OptionName>{dictionary.translate(role)}</ActionCombobox.OptionName>
                <ActionCombobox.OptionAction
                  onClick={() => handleOnClick(role)}
                  aria-label={restProps.icon === "close" ? "Close" : "Add"}
                >
                  {restProps.icon === "close" ? <CloseIcon /> : <ArrowLeftIcon />}
                </ActionCombobox.OptionAction>
              </ActionCombobox.Option>
            ))}
          </ActionCombobox.OptionList>
        </ScrollArea>
      </Card.Body>
    </Card.Root>
  );
}
