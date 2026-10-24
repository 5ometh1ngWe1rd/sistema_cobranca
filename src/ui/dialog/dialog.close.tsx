
import { DialogCloseProps } from "./dialog.types";
import * as Dialog from "@radix-ui/react-dialog";

export default function Close(props: DialogCloseProps) {
    return <Dialog.Close asChild>{props.children}</Dialog.Close>
}