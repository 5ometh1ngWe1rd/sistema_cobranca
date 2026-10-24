"use client";

import cn from "@/lib/tailwind/cn";

import * as Dialog from "@radix-ui/react-dialog";

import { DataTestId } from "@/types/data-test.types";
import { DialogContentProps } from "./types";
import { DialogContext } from "./root";
import { useContext } from "react";

export default function Content(props: DialogContentProps) {
  const { isNearToClose } = useContext(DialogContext);

  const classNameBySize =
    props.size === "lg"
      ? "max-w-[60rem]"
      : props.size === "md"
        ? "max-w-[50rem]"
        : props.size === "sm"
          ? "max-w-[40rem]"
          : "max-w-[30rem]";

  return (
    <Dialog.Portal>
      <Dialog.Overlay
        className={cn([
          "smooth-out fixed inset-0 animate-fade-in bg-black/50 transition-opacity duration-500",
          isNearToClose && "opacity-0",
        ])}
      />
      <Dialog.Content
        data-test={DataTestId.DIALOG_CONTENT}
        className={cn([
          "smooth-out fixed start-[50%] top-[50%] flex h-[max-content] max-h-[80svh] w-[90%] -translate-x-[50%] -translate-y-[50%] animate-fade-drop-in flex-col overflow-hidden rounded-md bg-background shadow-dialog transition-[opacity_transform] duration-500",
          isNearToClose && "-translate-y-[60%] scale-[80%] opacity-0",
          classNameBySize,
          props.className,
        ])}
      >
        {props.children}
      </Dialog.Content>
    </Dialog.Portal>
  );
}
