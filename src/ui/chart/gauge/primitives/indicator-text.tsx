export type IndicatorType = "up" | "down";

export default function IndicatorText(props: { score: number; indicatorType?: IndicatorType }) {
  const posYByIndicatorType = { up: "102", down: "120" };

  return (
    <text
      x="102"
      y={posYByIndicatorType[props.indicatorType ?? "up"]}
      fontSize="22"
      fill="rgb(var(--foreground))"
      textAnchor="middle"
    >
      {props.score}%
    </text>
  );
}
