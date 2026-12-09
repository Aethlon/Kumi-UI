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
      <svg viewBox="0 0 200 104" className="w-full" aria-hidden>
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
      </svg>
      {/* Readout sits in the open bottom of the arc: no needle, no overlap. */}
      <div className="pointer-events-none -mt-9 text-center leading-none">
        <p className="font-dotmatrix text-2xl text-foreground">{Math.round(clamped)}%</p>
      </div>
      {label ? <p className="mt-1.5 text-center text-micro">{label}</p> : null}
    </div>
  )
}

export { Gauge }
