import * as HoverCard from "@radix-ui/react-hover-card";
import { HoverCardArrowProps } from "./types";

export default function Arrow(props: HoverCardArrowProps) {
  return <HoverCard.Arrow 
  {...props} 
  className="fill-white"
  />;
}