import * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { cva, type VariantProps } from "class-variance-authority"
import { Clock, Timer } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { ProgressIndicator, ProgressTrack } from "../progress/progress"

export const rateLimitPanelVariants = cva(
  "flex w-full max-w-md flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 text-sm font-normal text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: {
        default: "",
        plain: "border-transparent bg-transparent p-0 shadow-none",
      },
      size: {
        sm: "gap-2 text-xs",
        default: "",
        lg: "gap-4",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type RateLimitPanelVariantProps = VariantProps<typeof rateLimitPanelVariants>

export interface RateLimitItem {
  id: string
  label: string
  used: number
  limit: number
  unit?: string
  /** Seconds until the window resets. Counts down live when `live` is on. */
  resetSeconds: number
  windowLabel?: string
}

export interface RateLimitPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  limits: RateLimitItem[]
  title?: string
  /** Tick reset countdowns every second. Defaults to true; disable for SSR snapshots. */
  live?: boolean
  /** Percent at which a row turns amber. Defaults to 90. */
  warningAt?: number
}

function formatCountdown(totalSeconds: number) {
  const safe = Math.max(0, Math.floor(totalSeconds))
  const h = Math.floor(safe / 3600)
  const m = Math.floor((safe % 3600) / 60)
  const s = safe % 60
  const mm = String(m).padStart(2, "0")
  const ss = String(s).padStart(2, "0")
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`
}

function RateLimitPanel({
  limits,
  title = "Rate limits",
  live = true,
  warningAt = 90,
  variant,
  size,
  className,
  ...props
}: RateLimitPanelProps & RateLimitPanelVariantProps) {
  const [remainingSeconds, setRemainingSeconds] = React.useState<Record<string, number>>(() =>
    Object.fromEntries(limits.map((limit) => [limit.id, limit.resetSeconds])),
  )

  React.useEffect(() => {
    if (!live) return
    const id = setInterval(() => {
      setRemainingSeconds((prev) => {
        const next: Record<string, number> = {}
        for (const limit of limits) {
          const current = prev[limit.id] ?? limit.resetSeconds
          next[limit.id] = current <= 1 ? limit.resetSeconds : current - 1
        }
        return next
      })
    }, 1000)
    return () => clearInterval(id)
  }, [limits, live])

  const exhausted = limits.filter((l) => l.used >= l.limit).length

  return (
    <div data-slot="rate-limit-panel" className={cn(rateLimitPanelVariants({ variant, size }), className)} {...props}>
      <div className="flex items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <Timer size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{title}</span>
        </p>
        {limits.length > 0 ? (
          <Badge variant="outline" className="shrink-0">
            <span className="font-dotmatrix tabular-nums">
              {exhausted}/{limits.length}
            </span>
            <span className="text-muted-foreground">at cap</span>
          </Badge>
        ) : null}
      </div>

      {limits.length === 0 ? (
        <p className="py-2 text-sm font-normal text-muted-foreground">No rate limits configured.</p>
      ) : (
        <ul className="grid gap-3.5">
          {limits.map((limit) => {
            const safeLimit = Math.max(0, limit.limit)
            const percent = safeLimit > 0 ? Math.min(100, Math.round((limit.used / safeLimit) * 100)) : 0
            const atCap = limit.used >= safeLimit && safeLimit > 0
            const tone = atCap || percent >= 100 ? "rose" : percent >= warningAt ? "amber" : "brand"
            const left = Math.max(0, safeLimit - limit.used)
            const countdown = formatCountdown(remainingSeconds[limit.id] ?? limit.resetSeconds)
            const unit = limit.unit ? ` ${limit.unit}` : ""
            return (
              <li key={limit.id} className="grid gap-1.5" data-tone={tone}>
                <div className="flex min-w-0 items-baseline justify-between gap-3">
                  <span className="truncate text-sm font-normal text-foreground">{limit.label}</span>
                  <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
                    {limit.used.toLocaleString("en-US")}
                    <span className="text-muted-foreground/60"> / </span>
                    {safeLimit.toLocaleString("en-US")}
                    {unit}
                  </span>
                </div>
                <ProgressPrimitive.Root
                  role="meter"
                  value={Math.min(Math.max(0, limit.used), Math.max(safeLimit, 1))}
                  min={0}
                  max={Math.max(safeLimit, 1)}
                  aria-label={limit.label}
                  aria-valuetext={`${limit.label}: ${limit.used} of ${safeLimit}${unit} used (${percent}%), resets in ${countdown}`}
                  className="w-full"
                >
                  <ProgressTrack className="h-1.5">
                    <ProgressIndicator
                      className={cn(
                        tone === "rose" ? "bg-rx-rose" : tone === "amber" ? "bg-rx-amber" : "bg-brand",
                        "motion-reduce:transition-none [&>span]:hidden",
                      )}
                    />
                  </ProgressTrack>
                </ProgressPrimitive.Root>
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5">
                  <span
                    className={cn(
                      "font-dotmatrix text-[0.7rem] tabular-nums",
                      atCap ? "text-rx-rose" : percent >= warningAt ? "text-rx-amber" : "text-muted-foreground",
                    )}
                  >
                    {atCap ? "AT CAP" : `${left.toLocaleString("en-US")} LEFT · ${percent}%`}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-normal text-muted-foreground">
                    <Clock size={12} weight="light" aria-hidden />
                    {limit.windowLabel ? `${limit.windowLabel} · ` : "Resets in "}
                    <span className="font-dotmatrix tabular-nums text-foreground">{countdown}</span>
                  </span>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export { RateLimitPanel }
