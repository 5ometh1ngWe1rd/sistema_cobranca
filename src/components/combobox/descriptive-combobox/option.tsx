import FormDataConverter from "@/lib/utils/form-data-extended.utils";
import IconButton from "@/ui/icon-button/icon-button";
import Checkbox from "@/ui/checkbox";
import cn from "@/lib/tailwind/cn";
import Link from "next/link";

import { createContext, useCallback, useContext } from "react";
import { FlagIcon, MinusIcon } from "@/ui/icon";
import { AlertContext } from "@/context/alert";
import { useDictionary } from "@/hooks";

import * as Popover from "@/components/popover";
import * as Combobox from "@/ui/combobox";
import * as List from "@/ui/list";
import * as Types from "./types";

const OptionContext = createContext<Types.OptionContextProps>({ optionId: "" });

export default function Option(props: Types.DescriptiveComboboxOptionProps) {
  return (
    <OptionContext.Provider value={{ name: props.taskName, optionId: props.id, description: props.description }}>
      <Combobox.Option ringColor={cn([props.completed ? "ring-success" : "ring-warning"])} id={props.id}>
        {props.children}
      </Combobox.Option>
    </OptionContext.Provider>
  );
}

export function OptionLink(props: Types.OptionLinkProps) {
  const { name } = useContext(OptionContext);

  return (
    <List.ItemFullSection>
      <Link className="hover:underline" href={props.href} onClick={(e) => e.stopPropagation()}>
        {name}
      </Link>
    </List.ItemFullSection>
  );
}

export function OptionName() {
  const { name } = useContext(OptionContext);
  return <List.ItemFullSection>{name}</List.ItemFullSection>;
}

export function OptionPriority(props: Types.OptionPriorityProps) {
  const { dictionary } = useDictionary();
  const { optionId } = useContext(OptionContext);

  return (
    <Popover.Priority actionId={optionId} type={props.type}>
      <IconButton aria-label={dictionary.translate("priority")} variant="ghost">
        {props.priority && <FlagIcon className={Types.priorityColor[props.priority]} />}
        {!props.priority && <MinusIcon />}
      </IconButton>
    </Popover.Priority>
  );
}

export function TextOptionProgress(props: Types.TextOptionProgressProps) {
  return (
    <p className="w-[4rem] text-end font-mono" onClick={(e) => e.stopPropagation()}>
      {props.done}/{props.total}
    </p>
  );
}

export function CheckOptionProgress({ onChangeCheckedAction, ...props }: Types.CheckOptionProgressProps) {
  const { dictionary } = useDictionary();
  const { optionId } = useContext(OptionContext);
  const { setLoading } = useContext(AlertContext);

  const checkTask = useCallback(
    async (checked: boolean) => {
      setLoading(true);
      if (!onChangeCheckedAction) return;

      const formData = FormDataConverter.fromRecord({ optionId, checked });

      await onChangeCheckedAction(null, formData);
      setLoading(false);
      window.location.reload();
    },
    [onChangeCheckedAction, optionId, setLoading]
  );

  return (
    <Checkbox
      onCheckedChange={checkTask}
      aria-label={dictionary.translate("completed")}
      checked={props.checked}
      variant="success"
    />
  );
}
