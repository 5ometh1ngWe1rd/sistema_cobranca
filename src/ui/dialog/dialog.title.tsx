import { Dialog } from "radix-ui";
import { ReactNode } from "react";

export default function Title(props: { children?: ReactNode }) {
  return (
    <Dialog.Title className="flex h-[5rem] w-full shrink-0 items-center border-b border-neutral px-sm text-lg font-bold">
      {props.children}
    </Dialog.Title>
  );
}
