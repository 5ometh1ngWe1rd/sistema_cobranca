"use client";

import { createContext, useCallback, useEffect, useState } from "react";
import { ACCEPT_DIALOG_SECTION_ID, DialogContextProps, DialogRootProps } from "./dialog.types";
import * as Dialog from "@radix-ui/react-dialog";

export const DialogContext = createContext<DialogContextProps>({ isNearToClose: false });

export default function Root({ onOpenChange, open, ...props }: DialogRootProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const [isNearToClose, setIsNearToClose] = useState(false);
  const isOpen = open ?? internalOpen;

  useEffect(() => {
    setIsNearToClose(isOpen);
  }, [isOpen]);

  const handleOnOpenChange = useCallback(
    (open: boolean) => {
      if (onOpenChange) onOpenChange(open);

      const systemLayout = document.getElementById(ACCEPT_DIALOG_SECTION_ID);

      if (open) {
        setInternalOpen(true);
        setIsNearToClose(true);
        systemLayout?.classList.add("smooth-out", "duration-500", "blur-sm");
      } else {
        systemLayout?.classList.remove("blur-sm");
        setIsNearToClose(false);
        setTimeout(() => setInternalOpen(false), 500);
      }
    },
    [onOpenChange]
  );

  return (
    <DialogContext.Provider value={{ isNearToClose }}>
      <Dialog.Root {...props} onOpenChange={handleOnOpenChange} open={isOpen}>
        {props.children}
      </Dialog.Root>
    </DialogContext.Provider>
  );
}
