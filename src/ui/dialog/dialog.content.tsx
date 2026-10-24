"use client";

import cn from "@/lib/tailwind/cn";
import { DialogContentProps } from "./dialog.types";
import * as Dialog from "@radix-ui/react-dialog";
import { DataTestId } from "@/types/data-test.types";
import { useContext } from "react";
import { DialogContext } from "./dialog.root";
import IconButton from "../icon-button/icon-button";
import { CloseIcon } from "../icon";

export default function Content(props: DialogContentProps) {
  const { isNearToClose } = useContext(DialogContext);

  return (
    <Dialog.Portal>
      <Dialog.Overlay
        className={cn([
          "smooth-out animate-fade-in fixed inset-0 bg-black/50 transition-opacity duration-500",
          !isNearToClose && "opacity-0",
        ])}
      />
      <Dialog.Content
        data-test={DataTestId.DIALOG_CONTENT}
        className={cn([
          "shadow-dialog animate-slide-in smooth-out fixed end-0 top-0 flex h-full w-[28.125rem] flex-col rounded-l-sm bg-background text-md outline-none transition-transform duration-500",
          !isNearToClose && "translate-x-[28.125rem]",
          props.className,
        ])}
      >
        <Dialog.Close asChild className="absolute start-0 ms-[-3rem] mt-[.5rem] bg-neutral-background">
          <IconButton
            variant="light-dark"
            className={cn([
              "smooth-out animate-slide-in transition-[opacity_background-color] duration-[500ms_300ms]",
              !isNearToClose && "opacity-0",
            ])}
          >
            <CloseIcon />
          </IconButton>
        </Dialog.Close>
        {props.children}
      </Dialog.Content>
    </Dialog.Portal>
  );
}
