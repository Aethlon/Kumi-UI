import * as React from "react"
import { ArrowDownIcon as ArrowDown, ArrowUpIcon as ArrowUp, MinusIcon as Minus } from "@kumi/icons"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"
import { Badge } from "../badge/badge"

export type KpiDeltaDirection = "up" | "down" | "flat"
export type KpiDeltaTone = "positive" | "negative" | "neutral"

const kpiDeltaVariants = cva("flex flex-col gap-3", {
  variants: {
    variant: {
      default:
        "rounded-2xl border border-border/35 bg-card p-4 shadow-[var(--shadow-card)]",
      quiet: "",
    },
    size: {
      sm: "text-xs",
      md: "text-sm",
      lg: "text-base",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export type KpiDeltaVariantProps = VariantProps<typeof kpiDeltaVariants>

const tonePill: Record<KpiDeltaTone, string> = {
  positive: "border-rx-emerald/25 bg-rx-emerald/10 text-rx-emerald",
  negative: "border-rx-rose/25 bg-rx-rose/10 text-rx-rose",
  neutral: "border-border/35 bg-muted/50 text-muted-foreground",
}

const toneVar: Record<KpiDeltaTone, string> = {
  positive: "var(--rx-emerald)",
  negative: "var(--rx-rose)",
  neutral: "var(--muted-foreground)",
}

function resolveTone(delta: number, invertPolarity: boolean): KpiDeltaTone {
  if (delta === 0) return "neutral"
  const good = invertPolarity ? delta < 0 : delta > 0
  return good ? "positive" : "negative"
}

function directionOf(delta: number): KpiDeltaDirection {
  return delta > 0 ? "up" : delta < 0 ? "down" : "flat"
}

export interface KpiDeltaProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "onSelect"
> {
  label: string
  value: string
  delta?: number
  deltaText?: string
  unit?: string
  deltaPrecision?: number
  invertPolarity?: boolean
  caption?: string
  /** Optional trailing glyph in the card header, e.g. a phosphor icon. */
  headerAccessory?: React.ReactNode
  /** Optional mini bar trend rendered along the card foot. */
  trend?: number[]
  "aria-label"?: string
}

function KpiDelta({
  label,
  value,
  delta,
  deltaText,
  unit = "%",
  deltaPrecision = 1,
  invertPolarity = false,
  caption,
  headerAccessory,
  trend,
  variant,
  size = "md",
  className,
  "aria-label": ariaLabel,
  ...props
}: KpiDeltaProps & KpiDeltaVariantProps) {
  const hasDelta = delta !== undefined || deltaText !== undefined
  const numeric = delta ?? 0
  const direction = directionOf(numeric)
  const tone = delta === undefined ? "neutral" : resolveTone(numeric, invertPolarity)
  const pillText =
    deltaText ??
    `${numeric > 0 ? "+" : ""}${numeric.toFixed(deltaPrecision)}${unit}`
  const directionWord =
    direction === "up" ? "increased" : direction === "down" ? "decreased" : "unchanged"
  const Icon = direction === "up" ? ArrowUp : direction === "down" ? ArrowDown : Minus
  const valueSize =
    size === "sm" ? "text-2xl" : size === "lg" ? "text-4xl" : "text-3xl"

  const [trendMounted, setTrendMounted] = React.useState(false)
  React.useEffect(() => {
    setTrendMounted(true)
  }, [])

  const trendMax = trend?.length ? Math.max(...trend, 0) : 0

  return (
    <div
      data-slot="kpi-delta"
      role="group"
      aria-label={ariaLabel ?? `${label}: ${value}`}
      className={cn(kpiDeltaVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="font-normal text-muted-foreground">{label}</p>
        {headerAccessory ? (
          <span aria-hidden className="shrink-0 text-muted-foreground">
            {headerAccessory}
          </span>
        ) : null}
      </div>
      <p className={cn("font-dotmatrix font-normal text-foreground tabular-nums", valueSize)}>
        <span key={value} className="s02-pop-in inline-block motion-reduce:animate-none">
          {value}
        </span>
      </p>
      {hasDelta || caption ? (
        <div className="flex flex-wrap items-center gap-2">
          {hasDelta ? (
            <Badge
              key={`${tone}-${pillText}`}
              variant="outline"
              data-tone={tone}
              data-direction={direction}
              className={cn("s02-pop-in font-dotmatrix tabular-nums motion-reduce:animate-none", tonePill[tone])}
            >
              <span className="sr-only">{directionWord} </span>
              <Icon size={12} weight="light" aria-hidden />
              {pillText}
            </Badge>
          ) : null}
          {caption ? (
            <span className="text-xs font-normal text-muted-foreground">{caption}</span>
          ) : null}
        </div>
      ) : null}
      {trend && trend.length > 0 ? (
        <div
          role="img"
          aria-label={`Trend over ${trend.length} periods, last ${trend[trend.length - 1]}`}
          className="flex h-10 items-end gap-1"
        >
          {trend.map((point, index) => {
            const heightPct =
              trendMax > 0 ? Math.max(8, (point / trendMax) * 100) : 8
            const isLast = index === trend.length - 1
            return (
              <span
                key={index}
                data-trend-bar={index}
                className="min-w-0 flex-1 rounded-sm transition-[height] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] motion-reduce:transition-none"
                style={{
                  height: `${trendMounted ? heightPct : 8}%`,
                  transitionDelay: `${Math.min(index * 20, 160)}ms`,
                  backgroundColor: isLast
                    ? toneVar[tone]
                    : "var(--muted-foreground)",
                  opacity: isLast ? 1 : 0.4,
                }}
              />
            )
          })}
        </div>
      ) : null}
    </div>
  )
}

export { KpiDelta, kpiDeltaVariants }
