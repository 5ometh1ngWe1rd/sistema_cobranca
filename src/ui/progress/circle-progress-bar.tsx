"use client";

import { memo, useId, useLayoutEffect, useState } from "react";
import { CloseIcon } from "../icon";

function useAnimatedValue(value: number, duration: number) {
  const [currentValue, setCurrenteValue] = useState(value);

  useLayoutEffect(() => {
    const stepDuration = 1 / 50;
    const totalSteps = duration / stepDuration;
    const stepSize = (value - currentValue) / totalSteps;
    let currentStep = 0;

    const interval = setInterval(
      () =>
        setCurrenteValue((currentValue) => {
          currentStep++;
          if (currentStep >= totalSteps) {
            clearInterval(interval);
            return value;
          }
          return currentValue + stepSize;
        }),
      stepDuration * 1000
    );

    return () => clearInterval(interval);
  }, [value, duration, currentValue]);
  return currentValue;
}

const AnimatedPercentage = memo(({ value, duration }: { value: number; duration: number }) => {
  const animatedValue = useAnimatedValue(value, duration);
  return Math.round(animatedValue * 100) / 100;
});

export type ProgressProps = {
  progress: number;
  strokeWidth?: 4;
  ballStrokeWidth?: 13;
  reduction?: 0.22;
  transitionDuration?: 0.5;
  transitionTimingFunction?: "ease";
  background?: string;
  hideBall?: false;
  hideValue?: false;
  gradient?: { stop: number; color: string }[];
  subtitle?: string;
  className?: string;
  suffix?: "%";
};

function ProgressComponent({
  progress = 0,
  strokeWidth = 4,
  ballStrokeWidth = 13,
  reduction = 0.22,
  transitionDuration = 0.5,
  transitionTimingFunction = "ease",
  background = "rgb(var(--neutral-background))",
  hideBall = false,
  hideValue = false,
  gradient = [
    { stop: 0, color: "rgb(var(--primary))" },
    { stop: 1, color: "rgb(var(--primary))" },
  ],
  suffix = "%",
  ...props
}: ProgressProps) {
  progress = Math.round(progress * 100) / 100;

  const uniqueId = useId();
  const width = 200;
  const center = width / 2;
  const height = center + center * Math.cos(reduction * Math.PI) || 200;
  const rotate = 110 + 100 * reduction;
  const radius = center - strokeWidth / 2 - ballStrokeWidth / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = (circumference * (100 - progress * (1 - reduction))) / 100;

  return (
    <div className={`relative ${props.className} flex size-full`}>
      <svg viewBox={`0 0 ${width} ${height}`} className="display-block w-full">
        <defs>
          <linearGradient id={"gradient" + uniqueId} x1="0%" y1="0%" x2="0%" y2="100%">
            {gradient.map(({ stop, color }) => (
              <stop key={stop} offset={stop * 100 + (suffix || "")} stopColor={color} />
            ))}
          </linearGradient>
        </defs>
        {!hideValue && (
          <g x={center} y={center} textAnchor="middle" fontSize="30" fill="rgb(var(--foreground))">
            {/* <AnimatedPercentage value={progress} duration={transitionDuration} /> {progress}%*/}
            <CloseIcon height="100%" width="100%" />
          </g>
        )}
        <text x={center} y={center + (90 * 3) / 4} textAnchor="middle" className="text-[26px] text-foreground">
          {props.subtitle}
        </text>
        <circle
          transform={`rotate(${rotate} ${center} ${center})`}
          id="path"
          cx={center}
          cy={center}
          r={radius}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={circumference * reduction}
          fill="none"
          stroke={background}
          strokeLinecap="round"
        ></circle>
        <circle
          style={{
            transition: `stroke-dashoffset ${transitionDuration}s ${transitionTimingFunction}`,
          }}
          transform={`rotate(${rotate} ${center} ${center})`}
          id="path"
          cx={center}
          cy={center}
          r={radius}
          strokeWidth={strokeWidth}
          strokeDasharray={`${circumference}`}
          strokeDashoffset={offset}
          fill="none"
          stroke={`url(#gradient${uniqueId})`}
          strokeLinecap="round"
        ></circle>
        {!hideBall && (
          <circle
            style={{
              transition: `stroke-dashoffset ${transitionDuration}s ${transitionTimingFunction}`,
            }}
            transform={`rotate(${rotate} ${center} ${center})`}
            id="path"
            cx={center}
            cy={center}
            r={radius}
            strokeWidth={ballStrokeWidth}
            strokeDasharray={`1 ${circumference}`}
            strokeDashoffset={offset}
            fill="none"
            stroke={`url(#gradient${uniqueId})`}
            strokeLinecap="round"
          ></circle>
        )}
      </svg>
      <div
        className="absolute rounded-xxs bg-background px-1 shadow-md"
        style={{
          transition: `stroke-dashoffset ${transitionDuration}s ${transitionTimingFunction}`,
          transform: `traslate(${center}px, ${center}px)`,
          top: center - 10,
          left: center - 10,
        }}
      >
        <span className="text-sm font-bold text-foreground">{progress}%</span>
      </div>
    </div>
  );
}
export const CircleProgress = memo(ProgressComponent);
CircleProgress.displayName = "Progress";
AnimatedPercentage.displayName = "AnimatedPercentage";

export default CircleProgress;
