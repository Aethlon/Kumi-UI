import * as React from "react"

import { Slider } from "../slider/slider"
import { cn } from "@kumi/utils"

interface RateLimitHour {
  label: string
  planned: number
  limit: number
}

function formatCount(value: number) {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`
  if (value >= 1000) return `${(value / 1000).toFixed(1).replace(/\.0$/, "")}K`
  return String(Math.round(value))
}

function RateLimitPlanner({
  hours,
  title = "Rate limit planner",
  adjustable = true,
  defaultMultiplier = 1,
  onMultiplierChange,
  className,
}: {
  hours: RateLimitHour[]
  title?: string
  adjustable?: boolean
  defaultMultiplier?: number
  onMultiplierChange?: (multiplier: number) => void
  className?: string
}) {
  const [multiplier, setMultiplier] = React.useState(
    Math.min(1.5, Math.max(0.5, defaultMultiplier)),
  )

  function changeMultiplier(value: number) {
    setMultiplier(value)
    onMultiplierChange?.(value)
  }

  const adjusted = hours.map((hour) => Math.max(0, hour.planned) * multiplier)
  const peak = adjusted.length > 0 ? Math.max(...adjusted) : 0
  const lineLimit = hours.length > 0 ? Math.max(...hours.map((hour) => hour.limit)) : 0
  const scale = Math.max(peak, lineLimit, 1)
  const limitPct = Math.min(100, Math.max(0, (lineLimit / scale) * 100))
  const overCount = hours.filter((hour, index) => adjusted[index] > hour.limit).length

  return (
    <div
      data-slot="rate-limit-planner"
      className={cn(
        "flex w-full max-w-xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <p className="font-dotmatrix text-xs whitespace-nowrap text-muted-foreground">
          {hours.length} HOURS
        </p>
      </div>

      {hours.length > 0 ? (
        <>
          <div className="relative">
            <div
              role="img"
              aria-label={`PEAK ${formatCount(peak)} / LIMIT ${formatCount(lineLimit)}`}
              className="flex h-36 items-end gap-1.5"
            >
              {hours.map((hour, index) => {
                const value = adjusted[index]
                const over = value > hour.limit
                const heightPct = (value / scale) * 100
                return (
                  <div
                    key={`${hour.label}-${index}`}
                    title={`${hour.label} · planned ${formatCount(value)} / limit ${formatCount(hour.limit)}${over ? " · over limit" : ""}`}
                    className={cn(
                      "flex-1 rounded-t-[3px] transition-[height,background-color] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                      over ? "bg-rx-rose" : "bg-brand",
                    )}
                    style={{
                      height: `${value > 0 ? Math.max(2, heightPct) : 0}%`,
                      opacity: over ? 1 : 0.7,
                      transitionDelay: `${index * 24}ms`,
                    }}
                  />
                )
              })}
            </div>
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 border-t border-dashed"
              style={{
                bottom: `${limitPct}%`,
                borderColor: "color-mix(in srgb, var(--rx-rose) 70%, transparent)",
              }}
            />
          </div>

          <div aria-hidden className="flex gap-1.5">
            {hours.map((hour, index) => (
              <span
                key={`${hour.label}-label-${index}`}
                className="flex-1 truncate text-center font-dotmatrix text-[0.6rem] text-muted-foreground"
              >
                {hour.label}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
              <span className="inline-flex items-center gap-1.5">
                <span aria-hidden className="size-2 rounded-[2px] bg-brand" />
                Planned
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span aria-hidden className="size-2 rounded-[2px] bg-rx-rose" />
                Over
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden
                  className="h-0 w-3 border-t border-dashed"
                  style={{ borderColor: "var(--rx-rose)" }}
                />
                Limit
              </span>
            </div>
            <p
              aria-live="polite"
              className="font-dotmatrix text-xs whitespace-nowrap text-muted-foreground"
            >
              PEAK <span className="text-foreground">{formatCount(peak)}</span> / LIMIT{" "}
              <span className="text-foreground">{formatCount(lineLimit)}</span>
              {overCount > 0 ? <span className="text-rx-rose"> · {overCount}H OVER</span> : null}
            </p>
          </div>
        </>
      ) : (
        <p className="text-sm font-normal text-muted-foreground">No hours planned.</p>
      )}

      {adjustable ? (
        <div className="grid gap-2 border-t border-border/30 pt-3">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-micro">Planned load</span>
            <span className="font-dotmatrix text-xs text-foreground">
              ×{multiplier.toFixed(2)}
            </span>
          </div>
          <Slider
            value={[multiplier]}
            min={0.5}
            max={1.5}
            step={0.05}
            aria-label="Planned multiplier"
            onValueChange={(value) =>
              changeMultiplier(Array.isArray(value) ? (value[0] ?? 1) : value)
            }
          />
          <div className="flex justify-between font-dotmatrix text-[0.6rem] text-muted-foreground">
            <span>0.5×</span>
            <span>1.5×</span>
          </div>
        </div>
      ) : null}
    </div>
  )
}

export { RateLimitPlanner }
export type { RateLimitHour }
