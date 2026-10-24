"use client";

import { DEFAULT_ARC_DEGREES, DEFAULT_END_SUCCESS, DEFAULT_START_DANGER } from "../primitives/popover-risk-trigger";
import { USE_GRADIENT_ID } from "../primitives/gradient";
import { GaugeContext } from "../provider";
import { useContext, useEffect, useState } from "react";

const MAX_SINGLE_STROKE_DASH = 257.45;

const INTERNAL_STROKE_WITH = "15";
const INTERNAL_ARC_CONFIG = DEFAULT_ARC_DEGREES + " 0 1 1";

const EXTERNAL_END = "150 120";
const EXTERNAL_START = "50 120";
const EXTERNAL_STROKE_WITH = "5";
const EXTERNAL_ARC_CONFIG = "65 65 0 1 1";

const FILL_COLOR = "none";

export default function FullRectGradient() {
  const { score } = useContext(GaugeContext);

  const [strokeDasharray, setStrokeDasharray] = useState(`${0 * MAX_SINGLE_STROKE_DASH}, ${MAX_SINGLE_STROKE_DASH}`);

  useEffect(() => {
    setStrokeDasharray(`${(score / 100) * MAX_SINGLE_STROKE_DASH}, ${MAX_SINGLE_STROKE_DASH}`);
  }, [score]);

  return (
    <>
      <g>
        <path
          id="internal-line"
          d={`M ${DEFAULT_START_DANGER} A ${INTERNAL_ARC_CONFIG} ${DEFAULT_END_SUCCESS}`}
          fill={FILL_COLOR}
          stroke="rgb(var(--neutral-background))"
          strokeWidth={INTERNAL_STROKE_WITH}
        />
        <path
          style={{ transition: "stroke-dasharray 0.5s ease-in-out" }}
          id="external-line"
          d={`M ${DEFAULT_START_DANGER} A ${INTERNAL_ARC_CONFIG} ${DEFAULT_END_SUCCESS}`}
          fill={FILL_COLOR}
          stroke={USE_GRADIENT_ID}
          strokeDashoffset="0"
          strokeDasharray={strokeDasharray}
          strokeWidth={INTERNAL_STROKE_WITH}
        />
        <path
          d={`M ${EXTERNAL_START} A ${EXTERNAL_ARC_CONFIG} ${EXTERNAL_END}`}
          fill={FILL_COLOR}
          stroke={USE_GRADIENT_ID}
          strokeWidth={EXTERNAL_STROKE_WITH}
        />
      </g>
    </>
  );
}
