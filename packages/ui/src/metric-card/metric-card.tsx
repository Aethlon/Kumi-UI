import * as React from "react"

import { Badge } from "../badge/badge"
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
} from "../card/card"
import { Sparkline } from "../sparkline/sparkline"
import { Stat } from "../stat/stat"
import { ChevronDownIcon, ChevronUpIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

/*
 * MetricCard — KPI surface assembled from Card (surface), Stat + CountUp
 * (value), Sparkline (trend) and Badge (delta / live). No bespoke surface.
 */

interface MetricCardProps {
  className?: string
  label: string
  /** Numbers animate through Stat's CountUp; strings render as-is. */
  value: number | string
  suffix?: string
  prefix?: string
  decimals?: number
  delta?: string
  trend?: "up" | "down" | "flat"
  live?: boolean
  /** Point series for the Sparkline. Omit to hide the chart. */
  trendData?: number[]
  /** Footer slot — target, window, caption. */
  footer?: React.ReactNode
  children?: React.ReactNode
}

function MetricCard({
  className,
  label,
  value,
  suffix,
  prefix,
  decimals,
  delta,
  trend = "flat",
  live = false,
  trendData,
  footer,
  children,
}: MetricCardProps) {
  return (
    <Card
      data-slot="metric-card"
      className={cn(
        "w-full min-w-0 gap-0 transition-[border-color,box-shadow] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:border-border hover:shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <CardHeader className="items-start gap-3">
        <Stat
          label={label}
          value={value}
          suffix={suffix}
          prefix={prefix}
          decimals={decimals}
          live={live}
          size="lg"
        />
        <CardAction>
          {live ? (
            <Badge
              variant="secondary"
              className="bg-brand/10 font-dotmatrix text-[0.65rem] tracking-widest text-brand shadow-none"
            >
              <span aria-hidden className="s02-breathe size-1.5 rounded-full bg-brand" />
              LIVE
            </Badge>
          ) : delta ? (
            <Badge
              variant="secondary"
              data-trend={trend}
              className={cn(
                "gap-0.5 font-dotmatrix text-[0.65rem] tabular-nums transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                trend === "up" && "text-rx-emerald",
                trend === "down" && "text-rx-rose",
                trend === "flat" && "text-muted-foreground",
              )}
            >
              {trend === "up" ? (
                <ChevronUpIcon className="size-3" />
              ) : trend === "down" ? (
                <ChevronDownIcon className="size-3" />
              ) : null}
              {delta}
            </Badge>
          ) : null}
        </CardAction>
      </CardHeader>

      {trendData && trendData.length > 1 ? (
        <CardContent className="mt-3">
          <Sparkline
            data={trendData}
            label={`${label} trend`}
            className="h-8"
          />
        </CardContent>
      ) : null}

      {children ? <CardContent className="mt-3">{children}</CardContent> : null}

      {footer ? (
        <CardFooter className="mt-4 justify-between gap-3">
          {footer}
        </CardFooter>
      ) : null}
    </Card>
  )
}

export { MetricCard }
export type { MetricCardProps }
