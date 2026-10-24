"use client";

import { DialogContext } from "./root";
import { CloseIcon } from "../icon";
import { useContext } from "react";

import * as Dialog from "@radix-ui/react-dialog";

import IconButton from "../icon-button/icon-button";
import cn from "@/lib/tailwind/cn";

export default function Close() {
  const { isNearToClose } = useContext(DialogContext);
  return (
    <Dialog.Close asChild className="absolute end-0 top-0 -translate-x-[50%] translate-y-[50%] bg-neutral-background">
      <IconButton
        variant="light-dark"
        className={cn([
          "smooth-out transition-[opacity_background-color] duration-[500ms_300ms]",
          isNearToClose && "opacity-0",
        ])}
      >
        <CloseIcon />
      </IconButton>
    </Dialog.Close>
  );
}
