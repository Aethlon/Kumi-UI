import * as React from "react"
import { ArrowDownIcon as ArrowDown, ArrowUpIcon as ArrowUp, MinusIcon as Minus } from "@kumi/icons"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"
import { Badge } from "../badge/badge"

export type StatDeltaDirection = "up" | "down" | "flat"
export type StatDeltaTone = "positive" | "negative" | "neutral"

const statDeltaVariants = cva("flex items-start justify-between gap-3", {
  variants: {
    variant: {
      default: "",
      divider: "border-b border-border/35 pb-3",
    },
    size: {
      sm: "text-xs",
      md: "text-sm",
      lg: "text-base",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export type StatDeltaVariantProps = VariantProps<typeof statDeltaVariants>

const tonePill: Record<StatDeltaTone, string> = {
  positive: "border-rx-emerald/25 bg-rx-emerald/10 text-rx-emerald",
  negative: "border-rx-rose/25 bg-rx-rose/10 text-rx-rose",
  neutral: "border-border/35 bg-muted/50 text-muted-foreground",
}

function resolveTone(delta: number, invertPolarity: boolean): StatDeltaTone {
  if (delta === 0) return "neutral"
  const good = invertPolarity ? delta < 0 : delta > 0
  return good ? "positive" : "negative"
}

function directionOf(delta: number): StatDeltaDirection {
  return delta > 0 ? "up" : delta < 0 ? "down" : "flat"
}

export interface StatDeltaProps extends Omit<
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
}

function StatDelta({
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
}: StatDeltaProps & StatDeltaVariantProps) {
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
    size === "sm" ? "text-base" : size === "lg" ? "text-2xl" : "text-xl"

  return (
    <div
      data-slot="stat-delta"
      data-tone={tone}
      data-direction={direction}
      className={cn(statDeltaVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 flex-col gap-0.5">
        <dt className="truncate font-normal text-muted-foreground">{label}</dt>
        {caption ? (
          <dd className="truncate text-xs font-normal font-dotmatrix text-muted-foreground tabular-nums">
            {caption}
          </dd>
        ) : null}
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <span className={cn("font-dotmatrix font-normal text-foreground tabular-nums", valueSize)}>
          {value}
        </span>
        {hasDelta ? (
          <Badge
            variant="outline"
            data-tone={tone}
            data-direction={direction}
            className={cn(
              "font-dotmatrix tabular-nums transition-[background-color,border-color,color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              tonePill[tone],
            )}
          >
            <span className="sr-only">{directionWord} </span>
            <Icon
              size={12}
              weight="light"
              aria-hidden
              className="transition-transform duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none"
            />
            {pillText}
          </Badge>
        ) : null}
      </div>
    </div>
  )
}

export { StatDelta, statDeltaVariants }
