import { Dialog } from "radix-ui";
import { DialogDescriptionProps } from "./dialog.types";
import { InfoIcon } from "../icon";
import cn from "@/lib/tailwind/cn";

export default function Description(props: DialogDescriptionProps) {
  return (
    <Dialog.Description
      className={cn([
        "bg-info-background text-info-foreground border-info-foreground flex gap-xxs rounded-xxs border p-xs text-sm font-bold",
        props.className,
      ])}
    >
      <InfoIcon className="shrink-0" />
      {props.children}
    </Dialog.Description>
  );
}
