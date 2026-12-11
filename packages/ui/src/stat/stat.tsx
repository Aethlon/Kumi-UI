import type { ReactNode } from "react"

import { ChevronDownIcon, ChevronUpIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { CountUp } from "../count-up/count-up"

/*
 * Stat — label, value, delta. Numeric values count up through CountUp on
 * mount (eased tween, reduced-motion aware). The block itself never moves;
 * the surrounding Card owns the lift.
 */

interface StatProps {
  label: string
  value: ReactNode | number
  /** Rendered after the value — "%", "ms", "runs". */
  suffix?: string
  /** Rendered before the value — "$", "≈". */
  prefix?: string
  /** Decimal places when `value` is a number. */
  decimals?: number
  delta?: string
  trend?: "up" | "down" | "flat"
  live?: boolean
  size?: "default" | "lg"
  className?: string
  valueClassName?: string
}

function Stat({
  label,
  value,
  suffix,
  prefix,
  decimals = 0,
  delta,
  trend = "flat",
  live = false,
  size = "default",
  className,
  valueClassName,
}: StatProps) {
  return (
    <div data-slot="stat" data-live={live || undefined} data-trend={trend} className={cn("min-w-0", className)}>
      <div className="flex items-center gap-2">
        {live ? (
          <span
            className="size-1.5 shrink-0 rounded-full bg-brand s02-breathe"
            aria-hidden
          />
        ) : null}
        <p className="text-micro min-w-0 truncate">{label}</p>
      </div>
      <div className="mt-2 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
        <span
          data-slot="stat-value"
          className={cn(
            "font-dotmatrix text-2xl leading-none tracking-tight text-foreground tabular-nums",
            size === "lg" && "text-3xl",
            valueClassName,
          )}
        >
          {prefix}
          {typeof value === "number" ? (
            <CountUp value={value} decimals={decimals} />
          ) : (
            value
          )}
          {suffix ? (
            <span className="text-[0.6em] tracking-normal text-muted-foreground">
              {suffix}
            </span>
          ) : null}
        </span>
        {delta ? (
          <span
            data-slot="stat-delta"
            data-trend={trend}
            className={cn(
              "inline-flex items-center gap-0.5 font-dotmatrix text-xs tabular-nums transition-[color,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              trend === "up" ? "text-foreground" : "text-muted-foreground",
            )}
          >
            <span className="sr-only">
              {trend === "up" ? "increased " : trend === "down" ? "decreased " : "unchanged "}
            </span>
            <span aria-hidden="true" className="inline-flex">
              {trend === "up" ? <ChevronUpIcon className="size-3" /> : null}
              {trend === "down" ? <ChevronDownIcon className="size-3" /> : null}
            </span>
            {delta}
          </span>
        ) : null}
      </div>
    </div>
  )
}

export { Stat }
export type { StatProps }
