export default function MaxMinText(props: { max: string; min: string }) {
  return (
    <>
      <text x="40" y="128" fontSize="7" fill="rgb(var(--foreground))" textAnchor="end">
        {props.min}
      </text>
      <path d="M 42 125 L 47 121" stroke="rgb(var(--foreground))" strokeWidth="1" />
      <text x="160" y="128" fontSize="7" fill="rgb(var(--foreground))" textAnchor="start">
        {props.max}
      </text>
      <path d="M 158 125 L 153 121" stroke="rgb(var(--foreground))" strokeWidth="1" />
    </>
  );
}
