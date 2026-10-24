"use client";

import cn from "@/lib/tailwind/cn";
import { GaugeContext } from "../provider";
import { useContext } from "react";

export default function PopoverRisk() {
  const { riskDescription, mouseOverPos } = useContext(GaugeContext);

  return mouseOverPos && riskDescription ? (
    <div
      className={cn([`z-1 pointer-events-none fixed rounded-md bg-neutral-background p-xs shadow-md`])}
      style={{ top: `${mouseOverPos.y - 40}px`, left: `${mouseOverPos.x + 20}px` }}
    >
      {riskDescription}
    </div>
  ) : undefined;
}
