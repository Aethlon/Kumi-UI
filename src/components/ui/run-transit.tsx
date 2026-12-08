import { useReducedMotion } from "motion/react"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface RunTransitEndpoint {
  label: string
}

/** Clock text ("00:04:12") or a duration in minutes, formatted as hh:mm:ss. */
type RunTransitDuration = string | number

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value))
}

function formatClock(minutes: number) {
  const totalSeconds = Math.max(0, Math.round(minutes * 60))
  const hours = Math.floor(totalSeconds / 3600)
  const mins = Math.floor((totalSeconds % 3600) / 60)
  const secs = totalSeconds % 60
  const pad = (part: number) => String(part).padStart(2, "0")
  return `${pad(hours)}:${pad(mins)}:${pad(secs)}`
}

function formatDuration(value?: RunTransitDuration) {
  if (value === undefined) return null
  return typeof value === "number" ? formatClock(value) : value
}

function RunTransit({
  origin,
  destination,
  progress,
  eta,
  elapsed,
  remaining,
  delayed = false,
  className,
}: {
  origin: RunTransitEndpoint
  destination: RunTransitEndpoint
  /** 0–1 fraction of the route travelled. */
  progress: number
  /** Minutes remaining (number) or a ready-made clock label (string). */
  eta?: RunTransitDuration
  /** Overrides the derived elapsed clock. */
  elapsed?: RunTransitDuration
  /** Overrides the remaining clock derived from eta. */
  remaining?: RunTransitDuration
  delayed?: boolean
  className?: string
}) {
  const reduceMotion = useReducedMotion()
  const fraction = clamp01(progress)
  const pct = Math.round(fraction * 100)
  const arrived = fraction >= 1

  const etaMinutes = typeof eta === "number" ? eta : null
  const elapsedLabel =
    formatDuration(elapsed) ??
    (etaMinutes !== null && fraction > 0 && fraction < 1
      ? formatClock((etaMinutes * fraction) / (1 - fraction))
      : null)
  const remainingLabel = formatDuration(remaining) ?? formatDuration(eta)

  const tween = reduceMotion
    ? undefined
    : "width var(--duration-layout) var(--ease-smooth), left var(--duration-layout) var(--ease-smooth)"

  return (
    <div
      data-slot="run-transit"
      data-delayed={delayed || undefined}
      className={cn(
        "flex w-full flex-col gap-4 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-micro">Agent run</p>
        <Badge
          variant="secondary"
          className={cn(
            "gap-1.5 font-dotmatrix text-[0.65rem]",
            delayed ? "bg-rx-amber/10 text-rx-amber" : "bg-brand/10 text-brand",
          )}
        >
          <span aria-hidden className="size-1.5 rounded-full bg-current" />
          {delayed ? "DELAYED" : "ON TIME"}
        </Badge>
      </div>

      <div className="flex flex-col gap-2">
        <div aria-hidden className="flex items-center gap-2">
          <span className="size-2 shrink-0 rounded-full bg-foreground" />
          <span className="relative h-px flex-1 border-t border-dashed border-border">
            <span
              className="absolute top-0 left-0 h-px bg-brand"
              style={{ width: `${fraction * 100}%`, transition: tween }}
            />
          </span>
          <span
            className={cn(
              "size-2 shrink-0 rounded-full ring-2",
              arrived ? "bg-brand ring-brand" : "bg-card ring-muted-foreground",
            )}
          />
        </div>
        <div className="flex items-baseline justify-between gap-3">
          <p className="min-w-0 truncate text-sm font-normal text-foreground">{origin.label}</p>
          <p className="min-w-0 truncate text-sm font-normal text-muted-foreground">
            {destination.label}
          </p>
        </div>
      </div>

      <div
        role="progressbar"
        aria-label={`Progress from ${origin.label} to ${destination.label}`}
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuetext={`${pct}% complete`}
        className="relative h-1.5 rounded-full bg-muted"
      >
        <span
          aria-hidden
          className="absolute inset-y-0 left-0 rounded-full bg-brand"
          style={{ width: `${fraction * 100}%`, transition: tween }}
        />
        <span
          aria-hidden
          className="absolute -top-[7px] size-3 bg-brand"
          style={{
            left: `${fraction * 100}%`,
            transform: "translateX(-50%)",
            clipPath: "polygon(50% 100%, 0 0, 100% 0)",
            transition: tween,
          }}
        />
      </div>

      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 font-dotmatrix text-xs text-muted-foreground">
        <span>
          {elapsedLabel ? (
            <>
              ELAPSED <span className="text-foreground">{elapsedLabel}</span>
            </>
          ) : (
            <>
              <span className="text-foreground">{pct}%</span> COMPLETE
            </>
          )}
        </span>
        <span>
          {remainingLabel ? (
            remaining !== undefined || typeof eta === "number" ? (
              <>
                REMAINING <span className="text-foreground">{remainingLabel}</span>
              </>
            ) : (
              <>
                ETA <span className="text-foreground">{remainingLabel}</span>
              </>
            )
          ) : (
            <>
              <span className="text-foreground">{100 - pct}%</span> TO GO
            </>
          )}
        </span>
      </div>
    </div>
  )
}

export { RunTransit }
export type { RunTransitDuration, RunTransitEndpoint }
