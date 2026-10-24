"use client";

import { createContext, useCallback, useEffect, useState } from "react";
import { DialogContextProps, DialogRootProps } from "./types";
import * as Dialog from "@radix-ui/react-dialog";
import { ACCEPT_DIALOG_SECTION_ID } from "../dialog/dialog.types";

export const DialogContext = createContext<DialogContextProps>({ isNearToClose: false });

export default function Root({ onOpenChange, open, ...props }: DialogRootProps) {
  const [controlledOpen, setControlledOpen] = useState<boolean>(open ?? false);
  const [isNearToClose, setIsNearToClose] = useState(false);

  const applyChangesForOpenState = useCallback(() => {
    const systemLayout = document.getElementById(ACCEPT_DIALOG_SECTION_ID);
    if (!systemLayout) return;

    setControlledOpen(true);
    setIsNearToClose(false);
    systemLayout.classList.add("smooth-out");
    systemLayout.classList.add("duration-500");
    systemLayout.classList.add("blur-sm");
  }, []);

  const applyChangesForCloseState = useCallback(() => {
    const systemLayout = document.getElementById(ACCEPT_DIALOG_SECTION_ID);
    if (!systemLayout) return;

    systemLayout.classList.remove("blur-sm");
    setIsNearToClose(true);
    setTimeout(() => setControlledOpen(false), 500);
  }, []);

  useEffect(() => {
    if (open === undefined) return;
    if (open) return applyChangesForOpenState();
    applyChangesForCloseState();
  }, [open, applyChangesForCloseState, applyChangesForOpenState]);

  const handleOnOpenChange = useCallback(
    (newOpenValue: boolean) => {
      if (onOpenChange) return onOpenChange(newOpenValue);
      if (open !== undefined) return;

      if (newOpenValue) applyChangesForOpenState();
      else applyChangesForCloseState();
    },
    [onOpenChange, applyChangesForCloseState, applyChangesForOpenState, open]
  );

  return (
    <DialogContext.Provider value={{ isNearToClose }}>
      <Dialog.Root onOpenChange={handleOnOpenChange} open={controlledOpen} {...props}>
        {props.children}
      </Dialog.Root>
    </DialogContext.Provider>
  );
}
