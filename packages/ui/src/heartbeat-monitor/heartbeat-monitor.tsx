import { HeartbeatIcon as Heartbeat } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { heartbeatMonitorVariants, type HeartbeatMonitorVariantProps } from "./heartbeat-monitor.variants"
import type { HeartbeatMonitorProps, HeartbeatStatus } from "./heartbeat-monitor.types"

/* Static trace: no CSS animation, so reduced-motion is safe by construction. */
const STATUS_STROKE: Record<HeartbeatStatus, string> = {
  live: "var(--rx-emerald)",
  stale: "var(--rx-amber)",
  down: "var(--rx-rose)",
}

const STATUS_DOT_CLASS: Record<HeartbeatStatus, string> = {
  live: "bg-rx-emerald",
  stale: "bg-rx-amber",
  down: "bg-rx-rose",
}

const STATUS_WORD: Record<HeartbeatStatus, string> = {
  live: "Live",
  stale: "Stale",
  down: "Down",
}

const WIDTH = 300
const HEIGHT = 56
const BASELINE = 32

function pulsePath(beats: number) {
  const count = Math.max(1, Math.min(6, Math.round(beats) || 1))
  const segment = WIDTH / count
  const points: Array<[number, number]> = []
  for (let i = 0; i < count; i++) {
    const x0 = i * segment
    points.push(
      [x0, BASELINE],
      [x0 + segment * 0.3, BASELINE],
      [x0 + segment * 0.42, BASELINE - 4],
      [x0 + segment * 0.5, BASELINE],
      [x0 + segment * 0.58, BASELINE + 6],
      [x0 + segment * 0.66, BASELINE - 22],
      [x0 + segment * 0.74, BASELINE + 8],
      [x0 + segment * 0.85, BASELINE],
    )
  }
  points.push([WIDTH, BASELINE])
  return points
    .map(([x, y], index) => `${index === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(" ")
}

function HeartbeatMonitor({
  className,
  variant = "default",
  size = "md",
  title = "Heartbeat",
  label = "Heartbeat trace",
  status = "live",
  lastBeat,
  intervalLabel,
  beats = 3,
  children,
  ...props
}: HeartbeatMonitorProps & HeartbeatMonitorVariantProps) {
  const count = Math.max(1, Math.min(6, Math.round(beats) || 1))

  return (
    <div
      data-slot="heartbeat-monitor"
      data-status={status}
      data-beats={count}
      className={cn(heartbeatMonitorVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            aria-hidden
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-border/35 bg-muted/50 text-muted-foreground"
          >
            <Heartbeat size={16} weight="light" aria-hidden="true" />
          </span>
          <span className="flex min-w-0 flex-col gap-0.5">
            <span className="truncate text-sm text-foreground">{title}</span>
            {intervalLabel ? (
              <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">{intervalLabel}</span>
            ) : null}
          </span>
        </div>
        <span className="flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground">
          <span
            aria-hidden
            className={cn(
              "size-1.5 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              STATUS_DOT_CLASS[status],
              status === "live" && "s02-breathe",
            )}
          />
          <span key={status} className="s02-pop-in motion-reduce:animate-none">
            {STATUS_WORD[status]}
          </span>
        </span>
      </div>

      <div className="h-14 w-full overflow-hidden rounded-lg border border-border/35 bg-muted/30">
        <svg
          key={count}
          role="img"
          aria-label={label}
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          preserveAspectRatio="none"
          className="s02-reveal h-full w-full motion-reduce:animate-none"
        >
          <path
            d={pulsePath(count)}
            fill="none"
            stroke={STATUS_STROKE[status]}
            strokeWidth={1.5}
            strokeLinejoin="round"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="transition-[stroke] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
          />
        </svg>
      </div>

      {lastBeat ? (
        <p aria-live="polite" className="flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground">
          <span>LAST BEAT</span>
          <span
            key={lastBeat}
            className="s02-pop-in font-dotmatrix text-sm text-foreground tabular-nums motion-reduce:animate-none"
          >
            {lastBeat}
          </span>
        </p>
      ) : null}

      {children}
    </div>
  )
}

export { HeartbeatMonitor }
