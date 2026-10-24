import * as Popover from "@radix-ui/react-popover";
import { PopoverRootProps } from "./types";

export default function Root(props: PopoverRootProps) {
  return <Popover.Root {...props} />;
}
