"use client";

import { DEFAULT_ARC_CONFIG, DEFAULT_END_SUCCESS, DEFAULT_START_DANGER } from "../primitives/popover-risk-trigger";
import { useContext, useEffect, useState } from "react";
import { GaugeContext } from "../provider";
import { useDictionary } from "@/hooks";

const FILL_COLOR = "none";
const STROKE_WITH = "15";

const MAX_ANGLE_NEEDLE = 262;
const MIN_ANGLE_NEEDLE = 129;

const END_DANGER = "51 50";
const START_WARNING = "62 34";
const END_WARNING = "138 34";
const START_SUCCESS = "149 50";

export default function SegmentRound() {
  const { dictionary } = useDictionary();

  const { score, handleOnMouseOver: handleMouseOver, handleOnMouseLeave: handleMouseLeave } = useContext(GaugeContext);

  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    setRotation((score / 100) * MAX_ANGLE_NEEDLE - MIN_ANGLE_NEEDLE);
  }, [score]);

  return (
    <>
      <g>
        <path
          d={`M ${DEFAULT_START_DANGER} A ${DEFAULT_ARC_CONFIG} ${END_DANGER}`}
          fill={FILL_COLOR}
          stroke="rgb(var(--danger))"
          strokeLinecap="round"
          strokeWidth={STROKE_WITH}
          onMouseMove={(e) => handleMouseOver(e, dictionary.translate("highRisk"))}
          onMouseLeave={handleMouseLeave}
        />
        <path
          d={`M ${START_WARNING} A ${DEFAULT_ARC_CONFIG} ${END_WARNING}`}
          fill={FILL_COLOR}
          stroke="rgb(var(--warning))"
          strokeLinecap="round"
          strokeWidth={STROKE_WITH}
          onMouseMove={(e) => handleMouseOver(e, dictionary.translate("attentionRisk"))}
          onMouseLeave={handleMouseLeave}
        />
        <path
          d={`M ${START_SUCCESS} A ${DEFAULT_ARC_CONFIG} ${DEFAULT_END_SUCCESS}`}
          fill={FILL_COLOR}
          stroke="rgb(var(--success))"
          strokeLinecap="round"
          strokeWidth={STROKE_WITH}
          onMouseMove={(e) => handleMouseOver(e, dictionary.translate("lowRisk"))}
          onMouseLeave={handleMouseLeave}
        />
      </g>
      <g transform={`translate(100,80) rotate(${rotation})`} style={{ transition: "transform 0.5s ease-in-out" }}>
        <polygon points="-6,0 6,0 0,-43" fill="rgb(var(--foreground))" />
        <circle cx="0" cy="0" r="8" fill="rgb(var(--foreground))" />
      </g>
    </>
  );
}
