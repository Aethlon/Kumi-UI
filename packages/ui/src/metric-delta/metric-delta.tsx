import * as React from "react"
import { ArrowDownIcon as ArrowDown, ArrowUpIcon as ArrowUp, MinusIcon as Minus } from "@kumi/icons"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"
import { Badge } from "../badge/badge"

export type DeltaDirection = "up" | "down" | "flat"
export type DeltaTone = "positive" | "negative" | "neutral"

const metricDeltaVariants = cva("flex flex-col gap-1", {
  variants: {
    variant: {
      default: "",
      compact: "",
    },
    size: {
      sm: "text-xs",
      md: "text-sm",
      lg: "text-base",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export type MetricDeltaVariantProps = VariantProps<typeof metricDeltaVariants>

const tonePill: Record<DeltaTone, string> = {
  positive: "border-rx-emerald/25 bg-rx-emerald/10 text-rx-emerald",
  negative: "border-rx-rose/25 bg-rx-rose/10 text-rx-rose",
  neutral: "border-border/35 bg-muted/50 text-muted-foreground",
}

function resolveTone(delta: number, invertPolarity: boolean): DeltaTone {
  if (delta === 0) return "neutral"
  const good = invertPolarity ? delta < 0 : delta > 0
  return good ? "positive" : "negative"
}

function directionOf(delta: number): DeltaDirection {
  return delta > 0 ? "up" : delta < 0 ? "down" : "flat"
}

export interface MetricDeltaProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "onSelect"
> {
  label: string
  /** Pre-formatted headline value, e.g. "48,210" or "$12.4k". */
  value: string
  /** Signed change, e.g. 12.4 for +12.4%. Omit with deltaText for custom text. */
  delta?: number
  /** Custom pill text, e.g. "12.4%". Wins over the formatted delta. */
  deltaText?: string
  /** Unit appended to a numeric delta. Defaults to "%". */
  unit?: string
  /** Decimals for a numeric delta. Defaults to 1. */
  deltaPrecision?: number
  /** Set when a decrease is good news, e.g. churn or latency. */
  invertPolarity?: boolean
  /** Small caption under the value, e.g. "vs previous 30 days". */
  caption?: string
}

function MetricDelta({
  label,
  value,
  delta,
  deltaText,
  unit = "%",
  deltaPrecision = 1,
  invertPolarity = false,
  caption,
  variant,
  size = "md",
  className,
  ...props
}: MetricDeltaProps & MetricDeltaVariantProps) {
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
    size === "sm" ? "text-xl" : size === "lg" ? "text-3xl" : "text-2xl"

  return (
    <div
      data-slot="metric-delta"
      className={cn(metricDeltaVariants({ variant, size }), className)}
      {...props}
    >
      <p className="font-normal text-muted-foreground">{label}</p>
      <div className="flex flex-wrap items-center gap-2">
        <span className={cn("font-dotmatrix font-normal text-foreground tabular-nums", valueSize)}>
          {value}
        </span>
        {hasDelta ? (
          <Badge
            key={`${direction}-${tone}`}
            variant="outline"
            data-tone={tone}
            data-direction={direction}
            className={cn(
              "animate-[s02-fade-in_180ms_var(--ease-snappy)] font-dotmatrix tabular-nums transition-[background-color,border-color,color] duration-200 ease-[var(--ease-snappy)] motion-reduce:animate-none motion-reduce:transition-none",
              tonePill[tone],
            )}
          >
            <span className="sr-only">{directionWord} </span>
            <Icon size={12} weight="light" aria-hidden />
            {pillText}
          </Badge>
        ) : null}
      </div>
      {caption && variant !== "compact" ? (
        <p className="text-xs font-normal text-muted-foreground">{caption}</p>
      ) : null}
    </div>
  )
}

export { MetricDelta, metricDeltaVariants }
