"use client";

import { useDictionary } from "@/hooks";
import { DialogContext } from "./root";
import { useContext } from "react";

import * as Dialog from "@radix-ui/react-dialog";

import cn from "@/lib/tailwind/cn";
import Button from "../button";

export default function Cancel() {
  const { isNearToClose } = useContext(DialogContext);
  const { dictionary } = useDictionary();
  return (
    <Dialog.Close asChild className="absolute -translate-x-[140%] bg-neutral-background">
      <Button
        variant="ghost"
        className={cn([
          "smooth-out transition-[opacity_background-color] duration-[500ms_300ms]",
          isNearToClose && "opacity-0",
        ])}
        aria-label="Cancel Action"
      >
        {dictionary.translate("cancel")}
      </Button>
    </Dialog.Close>
  );
}
