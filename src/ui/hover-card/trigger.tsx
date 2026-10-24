import * as HoverCard from "@radix-ui/react-hover-card";
import { HoverCardTriggerProps } from "./types";

export default function Trigger(props: HoverCardTriggerProps) {
  return <HoverCard.Trigger {...props} />;
}
