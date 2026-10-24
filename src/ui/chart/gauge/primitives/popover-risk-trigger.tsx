"use client";

import { useDictionary } from "@/hooks";
import { GaugeContext } from "../provider";
import { useContext } from "react";

const FILL_COLOR = "none";
const STROKE_COLOR = "transparent";

export const DEFAULT_ARC_DEGREES = "57 57";
export const DEFAULT_ARC_CONFIG = DEFAULT_ARC_DEGREES + " 0 0 1";

export const DEFAULT_START_DANGER = "56 115";
export const DEFAULT_START_WARNING = "58 40";
export const DEFAULT_START_SUCCESS = "142 40";
export const DEFAULT_END_SUCCESS = "144 115";

export default function PopoverRiskTrigger() {
  const { dictionary } = useDictionary();
  const { handleOnMouseOver: handleMouseOver, handleOnMouseLeave: handleMouseLeave } = useContext(GaugeContext);

  return (
    <g>
      <path
        d={`M ${DEFAULT_START_DANGER} A ${DEFAULT_ARC_CONFIG} ${DEFAULT_START_WARNING}`}
        fill={FILL_COLOR}
        stroke={STROKE_COLOR}
        strokeWidth={"20"}
        onMouseMove={(e) => handleMouseOver(e, dictionary.translate("highRisk"))}
        onMouseLeave={handleMouseLeave}
      />
      <path
        d={`M ${DEFAULT_START_WARNING} A ${DEFAULT_ARC_CONFIG} ${DEFAULT_START_SUCCESS}`}
        fill={FILL_COLOR}
        stroke={STROKE_COLOR}
        strokeWidth={"20"}
        onMouseMove={(e) => handleMouseOver(e, dictionary.translate("attentionRisk"))}
        onMouseLeave={handleMouseLeave}
      />
      <path
        d={`M ${DEFAULT_START_SUCCESS} A ${DEFAULT_ARC_CONFIG} ${DEFAULT_END_SUCCESS}`}
        fill={FILL_COLOR}
        stroke={STROKE_COLOR}
        strokeWidth={"20"}
        onMouseMove={(e) => handleMouseOver(e, dictionary.translate("lowRisk"))}
        onMouseLeave={handleMouseLeave}
      />
    </g>
  );
}
