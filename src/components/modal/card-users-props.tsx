"use client";

import ScrollArea from "@/ui/scroll-area/scroll-area";

import { User } from "@prisma/client";
import { ArrowLeftIcon, CloseIcon } from "@/ui/icon";
import { useDictionary } from "@/hooks";
import { useCallback } from "react";

import * as ActionCombobox from "@/components/combobox/action-combobox";
import * as Card from "@/ui/card";

type TUser = Omit<User, "email">;
type CardUsersProps = {
  title?: string;
  users: TUser[];
  icon?: "close" | "arrow-left";
  onClick?: (user: TUser) => void;
};

export default function CardUsers({ onClick, ...restProps }: CardUsersProps) {
  const { dictionary } = useDictionary();

  const handleOnClick = useCallback(
    (user: TUser) => {
      if (!onClick) return;
      onClick(user);
    },
    [onClick]
  );

  return (
    <Card.Root className="gap-xs rounded-sm border py-sm">
      <Card.Header className="px-sm text-md">{restProps.title}</Card.Header>
      <Card.Body>
        <ScrollArea className="px-sm">
          <ActionCombobox.OptionList placeholder={dictionary.translate("findUser")}>
            {restProps.users.map((user) => (
              <ActionCombobox.Option id={user.id} key={user.id}>
                <ActionCombobox.OptionAvatar src={user.imageUrl ?? undefined} name={user.name} />
                <ActionCombobox.OptionName>{user.name}</ActionCombobox.OptionName>
                <ActionCombobox.OptionAction
                  onClick={() => handleOnClick(user)}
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
