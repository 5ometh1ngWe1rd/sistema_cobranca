import { DialogTriggerProps } from "./dialog.types";
import * as Dialog from "@radix-ui/react-dialog";

export default function Trigger({ asChild, ...props }: DialogTriggerProps) {
  return <Dialog.Trigger asChild={asChild ?? true} {...props} />;
}
