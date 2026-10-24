"use client";

import { DEFAULT_ARC_DEGREES, DEFAULT_END_SUCCESS, DEFAULT_START_DANGER } from "../primitives/popover-risk-trigger";
import { USE_GRADIENT_ID } from "../primitives/gradient";
import { GaugeContext } from "../provider";
import { useContext, useEffect, useState } from "react";

const STROKE_WITH = "15";

const MAX_ROTATION = 255;
const MIN_ROTATION = 127;

const ARC_CONFIG = DEFAULT_ARC_DEGREES + " 0 1 1";

export default function FullRoundGradient() {
  const { score } = useContext(GaugeContext);

  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    setRotation((score / 100) * MAX_ROTATION - MIN_ROTATION);
  }, [score]);

  return (
    <>
      <path
        d={`M ${DEFAULT_START_DANGER} A ${ARC_CONFIG} ${DEFAULT_END_SUCCESS}`}
        fill="none"
        stroke={USE_GRADIENT_ID}
        strokeLinecap="round"
        strokeWidth={STROKE_WITH}
      />
      <g transform={`translate(100,78) rotate(${rotation})`} style={{ transition: "transform 0.5s ease-in-out" }}>
        <polygon points="-6,-37 6,-37 0,-48" fill="rgb(var(--foreground))" />
      </g>
    </>
  );
}
