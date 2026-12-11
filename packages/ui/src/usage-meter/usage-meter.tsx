import { TriangleAlertIcon as Warning } from "@kumi/icons"

import { Sparkline } from "../sparkline/sparkline"
import { cn } from "@kumi/utils"

interface UsageMeterSegment {
  label: string
  tokens: number
  color?: string
}

const DEFAULT_COLORS = [
  "var(--brand)",
  "var(--rx-sky)",
  "var(--rx-violet)",
  "var(--rx-amber)",
  "var(--rx-rose)",
  "var(--rx-emerald)",
]

function formatTokens(value: number) {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`
  if (value >= 1000) return `${(value / 1000).toFixed(1).replace(/\.0$/, "")}K`
  return String(Math.round(value))
}

function UsageMeter({
  segments,
  total,
  limit,
  daily,
  title = "Plan usage",
  className,
}: {
  segments: UsageMeterSegment[]
  total: number
  limit: number
  daily: number[]
  title?: string
  className?: string
}) {
  const percent = limit > 0 ? Math.round((total / limit) * 100) : 0
  const remaining = Math.max(0, limit - total)
  const warning = percent > 85
  const clamped = Math.min(100, Math.max(0, percent))

  return (
    <div
      data-slot="usage-meter"
      data-warning={warning || undefined}
      className={cn(
        "flex w-full max-w-md flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-micro">{title}</p>
        <p className="font-dotmatrix text-xs whitespace-nowrap text-muted-foreground">
          {formatTokens(total)} / {formatTokens(limit)}
        </p>
      </div>

      <div className="flex items-baseline gap-2">
        <p className="font-dotmatrix text-2xl text-foreground">
          {percent}
          <span className="text-base text-muted-foreground">%</span>
        </p>
        <p className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
          Used
        </p>
        {!warning ? (
          <p className="ml-auto font-dotmatrix text-xs whitespace-nowrap text-muted-foreground">
            {formatTokens(remaining)} LEFT
          </p>
        ) : null}
      </div>

      <div
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${percent}% of plan used`}
        className="flex h-2.5 w-full overflow-hidden rounded-full bg-muted"
      >
        {segments.length > 0 ? (
          segments.map((segment, index) => (
            <span
              key={`${segment.label}-${index}`}
              title={`${segment.label}: ${formatTokens(segment.tokens)} tokens`}
              className="h-full transition-[width] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none"
              style={{
                width: `${limit > 0 ? Math.min(100, (segment.tokens / limit) * 100) : 0}%`,
                background: segment.color ?? DEFAULT_COLORS[index % DEFAULT_COLORS.length],
              }}
            />
          ))
        ) : (
          <span
            className={cn("h-full transition-[width,background-color] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none", warning ? "bg-rx-amber" : "bg-brand")}
            style={{ width: `${clamped}%` }}
          />
        )}
      </div>

      {warning ? (
        <p aria-live="polite" className="flex items-center gap-1.5 text-xs font-normal text-rx-amber">
          <Warning size={14} weight="light" aria-hidden className="shrink-0" />
          {percent >= 100 ? "Over limit" : "Near limit"}
          <span className="font-dotmatrix text-[0.65rem]">
            · {formatTokens(remaining)} LEFT
          </span>
        </p>
      ) : null}

      {segments.length > 0 ? (
        <div className="flex flex-wrap gap-x-4 gap-y-1.5">
          {segments.map((segment, index) => (
            <span
              key={`${segment.label}-legend-${index}`}
              className="inline-flex items-center gap-1.5 text-xs font-normal text-muted-foreground"
            >
              <span
                aria-hidden
                className="size-2 rounded-full"
                style={{
                  background: segment.color ?? DEFAULT_COLORS[index % DEFAULT_COLORS.length],
                }}
              />
              {segment.label}
              <span className="font-dotmatrix text-foreground">
                {formatTokens(segment.tokens)}
              </span>
            </span>
          ))}
        </div>
      ) : null}

      {daily.length > 0 ? (
        <div className="grid gap-1.5 border-t border-border/30 pt-3">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-micro">Daily</span>
            <span className="font-dotmatrix text-xs text-muted-foreground">
              {formatTokens(daily[daily.length - 1] ?? 0)} TODAY
            </span>
          </div>
          <Sparkline data={daily} label="Daily token usage" className="h-12" />
        </div>
      ) : null}
    </div>
  )
}

export { UsageMeter }
export type { UsageMeterSegment }
