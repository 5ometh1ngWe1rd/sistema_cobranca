import * as Popover from "@radix-ui/react-popover";
import { PopoverCloseProps } from "./types";

export default function Close(props: PopoverCloseProps) {
  return (
    <Popover.Close className={props.className} asChild aria-label="Close">
      {props.children}
    </Popover.Close>
  );
}
