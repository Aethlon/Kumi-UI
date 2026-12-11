import { MinusIcon as Minus, TrendDownIcon as TrendDown, TrendUpIcon as TrendUp } from "@kumi/icons"

import { Badge } from "../badge/badge"
import { Sparkline } from "../sparkline/sparkline"
import { cn } from "@kumi/utils"

import { trendCardVariants, type TrendCardVariantProps } from "./trend-card.variants"
import type { TrendCardProps, TrendDirection } from "./trend-card.types"

const DIRECTION_META: Record<
  TrendDirection,
  { label: string; Icon: typeof TrendUp; well: string }
> = {
  up: { label: "Trending up", Icon: TrendUp, well: "text-rx-emerald" },
  down: { label: "Trending down", Icon: TrendDown, well: "text-rx-rose" },
  flat: { label: "Flat", Icon: Minus, well: "text-muted-foreground" },
}

function formatDelta(delta: number) {
  const sign = delta > 0 ? "+" : delta < 0 ? "-" : ""
  return `${sign}${Math.abs(delta)}%`
}

function TrendCard({
  label,
  value,
  unit,
  direction,
  deltaPercent,
  deltaLabel,
  invert = false,
  period,
  data,
  time,
  variant,
  density,
  className,
  children,
  ...props
}: TrendCardProps & TrendCardVariantProps) {
  const resolvedDirection: TrendDirection =
    direction ??
    (deltaPercent === undefined
      ? "flat"
      : deltaPercent > 0
        ? "up"
        : deltaPercent < 0
          ? "down"
          : "flat")
  const meta = DIRECTION_META[resolvedDirection]
  const { Icon } = meta

  const isGood =
    deltaPercent === undefined || deltaPercent === 0
      ? null
      : invert
        ? deltaPercent < 0
        : deltaPercent > 0
  const deltaText =
    isGood === null
      ? "text-muted-foreground"
      : isGood
        ? "text-rx-emerald"
        : "text-rx-rose"

  return (
    <article
      data-slot="trend-card"
      data-direction={resolvedDirection}
      className={cn(trendCardVariants({ variant, density }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-3">
        <span
          aria-hidden
          className={cn(
            "inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted/60 transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            invert && resolvedDirection !== "flat"
              ? isGood
                ? "text-rx-emerald"
                : "text-rx-rose"
              : meta.well,
          )}
        >
          <Icon size={16} weight="light" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-normal text-muted-foreground">{label}</h3>
          <p className="sr-only">{meta.label}</p>
        </div>
        {period ? (
          <Badge
            variant="outline"
            className="shrink-0 border-border/35 font-dotmatrix text-[0.62rem] tracking-wide text-muted-foreground uppercase"
          >
            {period}
          </Badge>
        ) : null}
      </div>

      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <p className="font-dotmatrix text-xl leading-none font-normal text-foreground tabular-nums">
          {value}
          {unit ? <span className="ml-1 text-xs text-muted-foreground">{unit}</span> : null}
        </p>
        {deltaPercent !== undefined ? (
          <p
            className={cn(
              "inline-flex items-center gap-1 font-dotmatrix text-xs tabular-nums transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              deltaText,
            )}
          >
            <Icon size={12} weight="light" aria-hidden />
            {formatDelta(deltaPercent)}
          </p>
        ) : (
          <p className="inline-flex items-center gap-1 text-xs font-normal text-muted-foreground">
            <Icon size={12} weight="light" aria-hidden />
            {meta.label}
          </p>
        )}
      </div>

      {data && data.length > 1 ? (
        <Sparkline
          key={data.join(",")}
          data={data}
          label={`${label} trend`}
          className="h-10 w-full"
        />
      ) : null}

      {children}

      {(deltaLabel || time) && (
        <p className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
          {[deltaLabel, time].filter(Boolean).join(" · ")}
        </p>
      )}
    </article>
  )
}

export { TrendCard }
