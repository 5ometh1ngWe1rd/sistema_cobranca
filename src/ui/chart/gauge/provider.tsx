"use client";

import { createContext, ReactNode, useCallback, useState } from "react";
import PopoverRiskTrigger from "./primitives/popover-risk-trigger";
import Gradient from "./primitives/gradient";
import MaxMinText from "./primitives/max-min-text";
import IndicatorText, { IndicatorType } from "./primitives/indicator-text";
import PopoverRisk from "./primitives/popover-risk";

export type GaugeContextProps = {
  handleOnMouseOver: (event: React.MouseEvent<SVGElement>, text: string) => void;
  handleOnMouseLeave: () => void;
  mouseOverPos: { x: number; y: number } | null;
  riskDescription: string | null;
  score: number;
};

export const GaugeContext = createContext<GaugeContextProps>({
  handleOnMouseLeave: () => {},
  handleOnMouseOver: () => {},
  riskDescription: null,
  mouseOverPos: null,
  score: 0,
});

export default function Provider(props: { score: number; indicatorType?: IndicatorType; children: ReactNode }) {
  const [riskDescription, setRiskDescription] = useState<string | null>(null);
  const [mouseOverPos, setMouseOverPos] = useState<{ x: number; y: number } | null>(null);

  const handleOnMouseOver = useCallback((event: React.MouseEvent<SVGElement>, text: string) => {
    setRiskDescription(text);
    setTimeout(() => setMouseOverPos({ x: event.clientX, y: event.clientY }), 100);
  }, []);

  const handleOnMouseLeave = useCallback(() => {
    setRiskDescription(null);
    setMouseOverPos(null);
  }, []);

  return (
    <GaugeContext.Provider
      value={{
        mouseOverPos,
        riskDescription,
        score: props.score,
        handleOnMouseOver,
        handleOnMouseLeave,
      }}
    >
      <div className="relative flex size-full">
        <svg width="100%" height="100%" viewBox="0 0 200 130">
          {props.children}

          <Gradient />
          <PopoverRiskTrigger />
          <MaxMinText max="100%" min="0%" />
          <IndicatorText score={props.score} indicatorType={props.indicatorType} />
        </svg>

        <PopoverRisk />
      </div>
    </GaugeContext.Provider>
  );
}
