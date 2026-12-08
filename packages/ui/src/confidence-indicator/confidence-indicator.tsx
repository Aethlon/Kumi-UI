import { cn } from "@kumi/utils"

function ConfidenceIndicator({
  value,
  label = "Confidence",
  className,
}: {
  value: number
  label?: string
  className?: string
}) {
  const clamped = Math.min(100, Math.max(0, value))
  const tone =
    clamped >= 70 ? "bg-brand" : clamped >= 40 ? "bg-rx-amber" : "bg-rx-rose"

  return (
    <div data-slot="confidence-indicator" className={cn("grid w-full max-w-xs gap-1.5", className)}>
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-micro">{label}</span>
        <span className="font-dotmatrix text-xs text-foreground">
          {Math.round(clamped)}%
        </span>
      </div>
      <div
        role="meter"
        aria-valuenow={Math.round(clamped)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
        className="h-1.5 w-full overflow-hidden rounded-full bg-muted"
      >
        <span
          className={cn("block h-full rounded-full transition-all duration-500 ease-[var(--ease-smooth)]", tone)}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  )
}

export { ConfidenceIndicator }
