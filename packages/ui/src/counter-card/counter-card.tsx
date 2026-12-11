import {
  ArrowDownRightIcon as ArrowDownRight,
  ArrowUpRightIcon as ArrowUpRight,
  MinusIcon as Minus,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { CountUp } from "../count-up/count-up"
import { counterCardVariants, type CounterCardVariantProps } from "./counter-card.variants"
import type { CounterCardProps } from "./counter-card.types"

function formatDelta(delta: number) {
  const magnitude = Math.abs(delta)
  const text = Number.isInteger(magnitude) ? String(magnitude) : magnitude.toFixed(1)
  if (delta > 0) return `+${text}%`
  if (delta < 0) return `-${text}%`
  return "0%"
}

function CounterCard({
  label,
  value,
  delta,
  deltaLabel,
  prefix,
  suffix,
  decimals = 0,
  duration = 0.9,
  icon,
  invertTrend = false,
  footer,
  className,
  variant,
  size,
  ...props
}: CounterCardProps & CounterCardVariantProps) {
  const isPositive = delta !== undefined && delta > 0
  const isNegative = delta !== undefined && delta < 0
  const good = delta !== undefined && delta !== 0 && (invertTrend ? isNegative : isPositive)

  const deltaTone = delta === undefined ? undefined : delta === 0 ? "flat" : good ? "good" : "bad"

  return (
    <div
      data-slot="counter-card"
      data-delta-tone={deltaTone}
      className={cn(counterCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-2">
        <p className="flex items-center gap-1.5 text-micro text-muted-foreground">
          {icon ? (
            <span aria-hidden className="inline-flex shrink-0 text-muted-foreground">
              {icon}
            </span>
          ) : null}
          {label}
        </p>
        {delta !== undefined ? (
          <span className="inline-flex items-center gap-1.5">
            <Badge
              key={formatDelta(delta)}
              variant="outline"
              className={cn(
                "s02-pop-in font-dotmatrix tabular-nums transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:animate-none motion-reduce:transition-none",
                good ? "text-rx-emerald" : delta === 0 ? "text-muted-foreground" : "text-rx-rose",
              )}
            >
              {isPositive ? (
                <ArrowUpRight size={12} weight="light" aria-hidden />
              ) : isNegative ? (
                <ArrowDownRight size={12} weight="light" aria-hidden />
              ) : (
                <Minus size={12} weight="light" aria-hidden />
              )}
              {formatDelta(delta)}
            </Badge>
          </span>
        ) : null}
      </div>
      <p className="font-dotmatrix text-3xl text-foreground tabular-nums">
        {prefix ? <span className="text-muted-foreground">{prefix}</span> : null}
        {/* separator="" keeps CounterCard's established ungrouped format
            (CountUp groups thousands by default). */}
        <CountUp value={value} decimals={decimals} duration={duration} separator="" />
        {suffix ? <span className="text-base text-muted-foreground">{suffix}</span> : null}
      </p>
      {deltaLabel ? <p className="text-xs font-normal text-muted-foreground">{deltaLabel}</p> : null}
      {footer ? <div className="border-t border-border/35 pt-2">{footer}</div> : null}
    </div>
  )
}

export { CounterCard }
