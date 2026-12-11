import type * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { cva, type VariantProps } from "class-variance-authority"
import { CoinsIcon as Coins, TrendDownIcon as TrendDown, TrendUpIcon as TrendUp } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { ProgressIndicator, ProgressTrack } from "../progress/progress"

export const spendMeterVariants = cva(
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

export type SpendMeterVariantProps = VariantProps<typeof spendMeterVariants>

export interface SpendMeterProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Amount spent today. */
  todaySpend: number
  /** Soft daily cap shown on the meter. When omitted, no meter clamp is shown. */
  dailyLimit?: number
  /** Yesterday's spend, for the day-over-day delta. */
  yesterdaySpend?: number
  /** Hourly buckets (oldest first) drawn as mini bars. */
  buckets?: number[]
  /** Title. Defaults to "Spend today". */
  label?: string
  /** Formats amounts. Defaults to `$` with two decimals when under 1000 cents precision matters. */
  formatValue?: (value: number) => string
}

function defaultFormat(value: number) {
  return `$${value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

/* Remounts on change so the short eased entrance replays: readings roll. */
function RollValue({ value }: { value: string | number }) {
  return (
    <span
      key={String(value)}
      data-motion="roll"
      className="inline-block tabular-nums [animation:s02-item-in_240ms_var(--ease-snappy)]"
    >
      {value}
    </span>
  )
}

function SpendMeter({
  todaySpend,
  dailyLimit,
  yesterdaySpend,
  buckets = [],
  label = "Spend today",
  formatValue,
  variant,
  size,
  className,
  ...props
}: SpendMeterProps & SpendMeterVariantProps) {
  const format = formatValue ?? defaultFormat
  const safeToday = Math.max(0, todaySpend)
  const safeLimit = dailyLimit !== undefined ? Math.max(0, dailyLimit) : undefined
  const percent =
    safeLimit !== undefined && safeLimit > 0
      ? Math.round((Math.min(safeToday, safeLimit) / safeLimit) * 100)
      : 0
  const over = safeLimit !== undefined && safeToday > safeLimit
  const tone = over ? "rose" : percent >= 80 ? "amber" : "brand"
  const delta =
    yesterdaySpend !== undefined && yesterdaySpend > 0
      ? ((safeToday - yesterdaySpend) / yesterdaySpend) * 100
      : undefined
  const maxBucket = Math.max(...buckets, 0)
  const peak = buckets.length ? Math.max(...buckets) : 0

  return (
    <div
      data-slot="spend-meter"
      data-tone={tone}
      className={cn(spendMeterVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 flex-wrap items-start justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <Coins size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{label}</span>
        </p>
        {delta !== undefined ? (
          <Badge key={Math.round(delta)} variant="outline" className="max-w-full shrink-0 [animation:s02-item-in_240ms_var(--ease-snappy)]">
            {delta >= 0 ? (
              <TrendUp size={12} weight="light" aria-hidden className={delta > 20 ? "text-rx-amber" : undefined} />
            ) : (
              <TrendDown size={12} weight="light" aria-hidden className="text-rx-emerald" />
            )}
            <span className="font-dotmatrix tabular-nums">
              {delta >= 0 ? "+" : ""}
              {Math.round(delta)}%
            </span>
            <span className="hidden text-muted-foreground min-[420px]:inline">vs yesterday</span>
          </Badge>
        ) : null}
      </div>

      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <p className="font-dotmatrix text-2xl text-foreground">
          <RollValue value={format(safeToday)} />
        </p>
        {safeLimit !== undefined ? (
          <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
            of {format(safeLimit)} daily · <RollValue value={`${percent}%`} />
          </p>
        ) : null}
        {over ? (
          <p className="font-dotmatrix text-xs text-rx-rose tabular-nums">
            OVER BY {format(safeToday - (safeLimit ?? 0))}
          </p>
        ) : null}
      </div>

      {safeLimit !== undefined ? (
        <ProgressPrimitive.Root
          role="meter"
          value={Math.min(safeToday, Math.max(safeLimit, 1))}
          min={0}
          max={Math.max(safeLimit, 1)}
          aria-label={label}
          aria-valuetext={`${format(safeToday)} spent today of ${format(safeLimit)} daily limit (${percent}%)`}
          className="w-full"
        >
          <ProgressTrack className="h-2">
            <ProgressIndicator
              className={cn(
                tone === "rose" ? "bg-rx-rose" : tone === "amber" ? "bg-rx-amber" : "bg-brand",
                "duration-500 ease-[var(--ease-smooth)] transition-[width,background-color] motion-reduce:transition-none [&>span]:hidden",
              )}
            />
          </ProgressTrack>
        </ProgressPrimitive.Root>
      ) : null}

      {buckets.length > 0 ? (
        <div>
          <div
            role="img"
            aria-label={`Hourly spend bars, peak ${format(peak)}`}
            className="s02-list-in flex h-12 items-end gap-1"
          >
            {buckets.map((value, index) => {
              const isMax = value === maxBucket && maxBucket > 0
              return (
                <span
                  key={index}
                  title={format(value)}
                  className={cn(
                    "min-w-0 flex-1 origin-bottom rounded-sm transition-[height,background-color] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                    isMax ? "bg-rx-amber" : "bg-brand/70",
                  )}
                  style={{ height: `${maxBucket > 0 ? Math.max(8, (value / maxBucket) * 100) : 8}%` }}
                />
              )
            })}
          </div>
          <div className="mt-1.5 flex justify-between font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
            <span>00:00</span>
            <span>PEAK {format(peak)}</span>
            <span>NOW</span>
          </div>
        </div>
      ) : (
        <p className="text-xs font-normal text-muted-foreground">No hourly buckets yet today.</p>
      )}
    </div>
  )
}

export { SpendMeter }
