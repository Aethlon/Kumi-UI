import { cn } from "@kumi/utils"

/* One hue per meaning (INTERACTION-CONTRACT §7): emerald = high, amber =
   moderate, rose = low. The printed percent and band word carry the state,
   never color alone. */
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
  const band =
    clamped >= 70
      ? { word: "High", tone: "bg-rx-emerald" }
      : clamped >= 40
        ? { word: "Moderate", tone: "bg-rx-amber" }
        : { word: "Low", tone: "bg-rx-rose" }

  return (
    <div
      data-slot="confidence-indicator"
      data-band={band.word.toLowerCase()}
      className={cn("grid w-full max-w-xs gap-1.5", className)}
    >
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-micro">{label}</span>
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          <span key={`${Math.round(clamped)}-${band.word}`} className="s02-overlay-in inline-block text-foreground">
            {Math.round(clamped)}%
          </span>{" "}
          · {band.word}
        </span>
      </div>
      <div
        role="meter"
        aria-valuenow={Math.round(clamped)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuetext={`${label} ${Math.round(clamped)} percent, ${band.word}`}
        aria-label={label}
        className="h-1.5 w-full overflow-hidden rounded-full bg-muted"
      >
        <span
          className={cn(
            "block h-full rounded-full transition-[width,background-color] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none",
            band.tone,
          )}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  )
}

export { ConfidenceIndicator }
