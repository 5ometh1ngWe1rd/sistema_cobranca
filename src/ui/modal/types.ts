import * as Dialog from "@radix-ui/react-dialog";
import { ReactNode } from "react";

export type DialogContextProps = { isNearToClose: boolean };
export type DialogRootProps = Dialog.DialogProps;
export type DialogTriggerProps = Dialog.DialogTriggerProps;
export type DialogContentProps = Dialog.DialogContentProps & { size?: "ssm" | "sm" | "md" | "lg" };
export type DialogBodyProps = { children?: ReactNode; className?: string };
export type DialogDescriptionProps = { children?: string; className?: string };
export type DialogFooterProps = { children?: ReactNode; className?: string };
export type DialogTitleProps = { children?: ReactNode; className?: string };
