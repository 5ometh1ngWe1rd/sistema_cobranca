const GRADIENT_ID = "gradient-id";
export const USE_GRADIENT_ID = `url(#${GRADIENT_ID})`;

export default function Gradient() {
  return (
    <defs>
      <linearGradient id={GRADIENT_ID} x1="0%" y1="0%" x2="100%" y2="0%" spreadMethod="pad">
        <stop offset="0%" style={{ stopColor: "rgb(var(--danger))", stopOpacity: 1 }} />
        <stop offset="40%" style={{ stopColor: "rgb(var(--warning))", stopOpacity: 1 }} />
        <stop offset="60%" style={{ stopColor: "rgb(var(--warning))", stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: "rgb(var(--success))", stopOpacity: 1 }} />
      </linearGradient>
    </defs>
  );
}
