import { cn } from "@kumi/utils"

function Gauge({
  value,
  label,
  className,
}: {
  value: number
  label?: string
  className?: string
}) {
  const clamped = Math.min(100, Math.max(0, value))
  const arcLength = Math.PI * 90
  const angle = -90 + clamped * 1.8

  return (
    <div
      data-slot="gauge"
      role="meter"
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label ?? "Gauge"}
      className={cn("relative w-full max-w-52", className)}
    >
      <svg viewBox="0 0 200 110" className="w-full">
        <path
          d="M 10 100 A 90 90 0 0 1 190 100"
          fill="none"
          stroke="var(--muted)"
          strokeWidth={12}
          strokeLinecap="round"
        />
        <path
          d="M 10 100 A 90 90 0 0 1 190 100"
          fill="none"
          stroke="var(--chart-2)"
          strokeWidth={12}
          strokeLinecap="round"
          strokeDasharray={arcLength}
          strokeDashoffset={arcLength * (1 - clamped / 100)}
          style={{ transition: "stroke-dashoffset var(--duration-layout) var(--ease-smooth)" }}
        />
        <line
          x1={100}
          y1={100}
          x2={62}
          y2={100}
          stroke="var(--foreground)"
          strokeWidth={2.5}
          strokeLinecap="round"
          transform={`rotate(${angle + 90} 100 100)`}
          style={{ transition: "transform var(--duration-layout) var(--ease-smooth)" }}
        />
        <circle cx={100} cy={100} r={5} fill="var(--foreground)" />
      </svg>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 text-center">
        <p className="font-dotmatrix text-2xl text-foreground">{Math.round(clamped)}%</p>
        {label ? (
          <p className="text-micro">{label}</p>
        ) : null}
      </div>
    </div>
  )
}

export { Gauge }
