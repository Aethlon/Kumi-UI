import type * as React from "react"
import { useState } from "react"
import { EyeIcon as Eye, EyeSlashIcon as EyeSlash } from "@kumi/icons"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"

export const watchlistCardVariants = cva(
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

export type WatchlistCardVariantProps = VariantProps<typeof watchlistCardVariants>

export type WatchlistCardStatus = "ok" | "warning" | "breached"
export type WatchlistCardOperator = "above" | "below"

export interface WatchlistCardProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string
  value: number
  unit?: string
  decimals?: number
  deltaLabel?: string
  /** Alert limit. Status is derived from it unless `status` is given. */
  threshold?: number
  operator?: WatchlistCardOperator
  thresholdLabel?: string
  status?: WatchlistCardStatus
  /** Ordered sparkline samples, oldest first. */
  sparkline?: number[]
  watched?: boolean
  defaultWatched?: boolean
  onWatchedChange?: (watched: boolean) => void
}

const STATUS_LABEL: Record<WatchlistCardStatus, string> = {
  ok: "OK",
  warning: "WARNING",
  breached: "BREACHED",
}

const STATUS_DOT: Record<WatchlistCardStatus, string> = {
  ok: "bg-rx-emerald",
  warning: "bg-rx-amber",
  breached: "bg-rx-rose",
}

const STATUS_TEXT: Record<WatchlistCardStatus, string> = {
  ok: "text-muted-foreground",
  warning: "text-rx-amber",
  breached: "text-rx-rose",
}

function deriveStatus(
  value: number,
  threshold: number | undefined,
  operator: WatchlistCardOperator,
): WatchlistCardStatus {
  if (threshold === undefined) return "ok"
  const band = Math.abs(threshold) * 0.1
  if (operator === "above") {
    if (value >= threshold) return "breached"
    if (band > 0 && value >= threshold - band) return "warning"
    return "ok"
  }
  if (value <= threshold) return "breached"
  if (band > 0 && value <= threshold + band) return "warning"
  return "ok"
}

function WatchlistCard({
  label = "p95 latency",
  value,
  unit,
  decimals = 0,
  deltaLabel,
  threshold,
  operator = "above",
  thresholdLabel,
  status,
  sparkline,
  watched,
  defaultWatched = true,
  onWatchedChange,
  variant,
  size,
  className,
  ...props
}: WatchlistCardProps & WatchlistCardVariantProps) {
  const [internalWatched, setInternalWatched] = useState(defaultWatched)
  const isWatched = watched ?? internalWatched
  const resolved: WatchlistCardStatus = status ?? deriveStatus(value, threshold, operator)
  const formatted = value.toFixed(decimals)
  const limitText =
    thresholdLabel ??
    (threshold !== undefined
      ? `ALERT ${operator === "above" ? "ABOVE" : "BELOW"} ${threshold.toFixed(decimals)}${unit ? ` ${unit.toUpperCase()}` : ""}`
      : undefined)

  const toggle = () => {
    const next = !isWatched
    if (watched === undefined) setInternalWatched(next)
    onWatchedChange?.(next)
  }

  let sparkPoints: string | undefined
  if (sparkline && sparkline.length >= 2) {
    const min = Math.min(...sparkline)
    const max = Math.max(...sparkline)
    const span = max - min || 1
    sparkPoints = sparkline
      .map((v, i) => `${(i / (sparkline.length - 1)) * 100},${22 - ((v - min) / span) * 18}`)
      .join(" ")
  }

  return (
    <div
      data-slot="watchlist-card"
      data-status={resolved}
      data-watched={isWatched}
      className={cn(watchlistCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-2">
        <Eye size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
        <p className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{label}</p>
        <button
          type="button"
          aria-pressed={isWatched}
          aria-label={isWatched ? `Stop watching ${label}` : `Watch ${label}`}
          onClick={toggle}
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg border border-border/35 bg-transparent text-muted-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 sm:size-8"
        >
          {isWatched ? (
            <Eye size={16} weight="light" aria-hidden />
          ) : (
            <EyeSlash size={16} weight="light" aria-hidden />
          )}
        </button>
      </div>

      <div className="flex min-w-0 flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
        <p className="font-dotmatrix text-2xl tabular-nums text-foreground">
          {formatted}
          {unit ? <span className="text-base text-muted-foreground"> {unit}</span> : null}
        </p>
        {deltaLabel ? (
          <p className="font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
            {deltaLabel}
          </p>
        ) : null}
      </div>

      {sparkPoints ? (
        <svg
          aria-hidden
          viewBox="0 0 100 24"
          preserveAspectRatio="none"
          className="h-6 w-full"
          data-slot="watchlist-card-sparkline"
        >
          <polyline
            points={sparkPoints}
            fill="none"
            stroke="var(--brand)"
            strokeWidth={1.5}
            strokeLinejoin="round"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      ) : null}

      <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-1">
        {limitText ? (
          <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">{limitText}</p>
        ) : (
          <span />
        )}
        <Badge variant="outline" className={cn("shrink-0 font-dotmatrix transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none", STATUS_TEXT[resolved])}>
          <span aria-hidden className={cn("size-1.5 rounded-full", STATUS_DOT[resolved])} />
          {STATUS_LABEL[resolved]}
        </Badge>
      </div>
    </div>
  )
}

export { WatchlistCard }
