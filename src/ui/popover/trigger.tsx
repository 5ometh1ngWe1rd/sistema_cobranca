import * as Popover from "@radix-ui/react-popover";
import { PopoverTriggerProps } from "./types";

export default function Trigger(props: PopoverTriggerProps) {
  return <Popover.Trigger asChild>{props.children}</Popover.Trigger>;
}
