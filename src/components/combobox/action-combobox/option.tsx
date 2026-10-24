import { ActionComboboxOptionNameProps, ActionComboboxOptionProps } from "./types";
import { ReactNode } from "react";

import * as Combobox from "@/ui/combobox";
import * as Avatar from "@/ui/avatar";
import * as List from "@/ui/list";

import IconButton from "@/ui/icon-button/icon-button";
import StringUtils from "@/lib/utils/strings.utils";

export default function Option(props: ActionComboboxOptionProps) {
  return (
    <Combobox.Option id={props.id} className="p-xs">
      {props.children}
    </Combobox.Option>
  );
}

export function OptionName(props: ActionComboboxOptionNameProps) {
  return <List.ItemFullSection>{props.children}</List.ItemFullSection>;
}

export function OptionAvatar(props: { src?: string; name: string }) {
  return (
    <Avatar.Root className="shrink-0">
      <Avatar.Image src={props.src} alt="Option Photo" />
      <Avatar.Fallback>{StringUtils.getInitialsFromName(props.name)}</Avatar.Fallback>
    </Avatar.Root>
  );
}

export function OptionAction(props: { children?: ReactNode; onClick?: () => void; "aria-label": string }) {
  return (
    <IconButton variant="ghost" onClick={props.onClick} aria-label={props["aria-label"]}>
      {props.children}
    </IconButton>
  );
}
