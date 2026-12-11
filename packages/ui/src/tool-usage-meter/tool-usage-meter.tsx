import type * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { cva, type VariantProps } from "class-variance-authority"
import { GaugeIcon as Gauge } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { ProgressIndicator, ProgressTrack } from "../progress/progress"

export const toolUsageMeterVariants = cva(
  "flex w-full max-w-md flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 font-normal text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: { default: "", plain: "border-transparent bg-transparent p-0 shadow-none" },
      size: { sm: "gap-2 p-3 text-xs", default: "", lg: "gap-4 p-5" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)
export type ToolUsageMeterVariantProps = VariantProps<typeof toolUsageMeterVariants>

export interface ToolUsageMeterProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Row title. Defaults to "Tool calls". */
  label?: string
  /** Calls made so far this run. */
  used: number
  /** Call allowance (meter maximum). */
  limit: number
  /** Percent at which the bar turns amber. Defaults to 80. */
  warningAt?: number
  /** Formats counts for display. Defaults to locale numbers. */
  formatValue?: (value: number) => string
}

const FILL_TONE = {
  brand: "bg-brand",
  amber: "bg-rx-amber",
  rose: "bg-rx-rose",
} as const

/* Keyed value cells re-mount on change and play one eased tween; the final
   value is always the rendered text (reduced motion collapses the tween). */
const ROLL_CLASS =
  "inline-block animate-[s02-item-in_0.24s_var(--ease-snappy)_both] motion-reduce:animate-none"

function RollValue({
  value,
  children,
  className,
}: {
  value: number | string
  children: React.ReactNode
  className?: string
}) {
  return (
    <span key={String(value)} data-motion="roll" className={cn(ROLL_CLASS, className)}>
      {children}
    </span>
  )
}

function ToolUsageMeter({
  label = "Tool calls",
  used,
  limit,
  warningAt = 80,
  formatValue,
  variant,
  size,
  className,
  ...props
}: ToolUsageMeterProps & ToolUsageMeterVariantProps) {
  const format = formatValue ?? ((value: number) => Math.round(value).toLocaleString("en-US"))
  const safeLimit = Math.max(0, limit)
  const clamped = Math.min(Math.max(0, used), safeLimit)
  const percent = safeLimit > 0 ? Math.round((clamped / safeLimit) * 100) : 0
  const over = used > safeLimit && safeLimit > 0
  const tone = over || percent >= 100 ? "rose" : percent >= warningAt ? "amber" : "brand"
  const remaining = safeLimit - used

  return (
    <div data-slot="tool-usage-meter" data-tone={tone} className={cn(toolUsageMeterVariants({ variant, size }), className)} {...props}>
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <Gauge size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{label}</span>
        </p>
        <p className="shrink-0 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
          <RollValue value={used}>{format(used)}</RollValue>
          <span className="text-muted-foreground/60"> / </span>
          {format(safeLimit)}
        </p>
      </div>
      <ProgressPrimitive.Root
        role="meter"
        value={clamped}
        min={0}
        max={Math.max(safeLimit, 1)}
        aria-label={label}
        aria-valuetext={`${format(used)} of ${format(safeLimit)} calls (${percent}%)`}
        className="w-full"
      >
        <ProgressTrack className="s02-list-in h-2">
          <ProgressIndicator
            className={cn(
              FILL_TONE[tone],
              "transition-[width,background-color] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none [&>span]:hidden",
            )}
          />
          <span
            aria-hidden
            className="absolute inset-y-0 z-10 w-px -translate-x-1/2 bg-foreground/70 transition-[left,background-color] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none"
            style={{ left: `${Math.min(100, Math.max(0, warningAt))}%` }}
          />
        </ProgressTrack>
      </ProgressPrimitive.Root>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
        <p className="font-dotmatrix text-xs tabular-nums text-foreground">
          <RollValue value={percent}>{percent}%</RollValue> USED
        </p>
        {over ? (
          <p key="over" data-motion="tone-swap" className="flex animate-[s02-item-in_0.24s_var(--ease-snappy)_both] items-center gap-1.5 text-xs font-normal whitespace-nowrap text-foreground motion-reduce:animate-none">
            <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-rx-rose" />
            OVER BY <span className="font-dotmatrix tabular-nums">{format(Math.abs(remaining))} CALLS</span>
          </p>
        ) : percent >= warningAt ? (
          <p key="near" data-motion="tone-swap" className="flex animate-[s02-item-in_0.24s_var(--ease-snappy)_both] items-center gap-1.5 text-xs font-normal whitespace-nowrap text-foreground motion-reduce:animate-none">
            <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-rx-amber" />
            Near limit <span className="font-dotmatrix tabular-nums">{format(Math.max(0, remaining))} left</span>
          </p>
        ) : (
          <p key="within" data-motion="tone-swap" className="flex animate-[s02-item-in_0.24s_var(--ease-snappy)_both] items-center gap-1.5 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums motion-reduce:animate-none">
            <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-brand" />
            {format(Math.max(0, remaining))} LEFT
          </p>
        )}
      </div>
    </div>
  )
}
export { ToolUsageMeter }
