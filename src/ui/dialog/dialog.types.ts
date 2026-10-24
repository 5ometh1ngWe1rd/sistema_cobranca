import * as Dialog from "@radix-ui/react-dialog";
import { ReactNode } from "react";

export const ACCEPT_DIALOG_SECTION_ID = "accept-dialog-section"; //TODO: Ao invés de fazer visivel este id para ser utilizado por uma div, criar um componente que já contem isto como id e exportar daqui.

export type DialogContextProps = { isNearToClose: boolean };
export type DialogRootProps = Dialog.DialogProps;
export type DialogCloseProps = { children?: ReactNode };
export type DialogTriggerProps = Dialog.DialogTriggerProps;
export type DialogContentProps = Dialog.DialogContentProps;
export type DialogBodyProps = { children?: ReactNode; className?: string };
export type DialogDescriptionProps = { children?: string; className?: string };
export type DialogFooterProps = { children?: ReactNode; className?: string };
