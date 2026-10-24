import * as HoverCard from "@radix-ui/react-hover-card";
import { HoverCardPortalProps } from "./types";

export default function Portal(props: HoverCardPortalProps) {
  return <HoverCard.Portal {...props} />;
}