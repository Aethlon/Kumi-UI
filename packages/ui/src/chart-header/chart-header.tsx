import { MinusIcon as Minus, TrendDownIcon as TrendDown, TrendUpIcon as TrendUp } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { chartHeaderVariants, type ChartHeaderVariantProps } from "./chart-header.variants"
import type { ChartHeaderProps, ChartInsightTone } from "./chart-header.types"

const INSIGHT_ICON: Record<ChartInsightTone, typeof TrendUp> = {
  up: TrendUp,
  down: TrendDown,
  flat: Minus,
}

const INSIGHT_CLASS: Record<ChartInsightTone, string> = {
  up: "text-rx-emerald",
  down: "text-rx-rose",
  flat: "text-muted-foreground",
}

function ChartHeader({
  title,
  insight,
  insightTone = "flat",
  meta,
  badgeLabel,
  actions,
  className,
  variant,
  size,
  children,
  ...props
}: ChartHeaderProps & ChartHeaderVariantProps) {
  const InsightIcon = INSIGHT_ICON[insightTone]
  return (
    <div
      data-slot="chart-header"
      data-insight-tone={insightTone}
      className={cn(chartHeaderVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 data-slot="chart-header-title" className="text-base font-semibold text-foreground">
              {title}
            </h3>
            {badgeLabel ? (
              <Badge variant="secondary" className="gap-1.5 font-dotmatrix">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-rx-emerald" />
                {badgeLabel}
              </Badge>
            ) : null}
          </div>
          {insight ? (
            <p
              key={`${insightTone}:${insight}`}
              className="flex items-start gap-1.5 text-sm font-normal text-muted-foreground transition-opacity duration-200 ease-[var(--ease-smooth)] [animation:s02-fade-in_200ms_var(--ease-smooth)_both] motion-reduce:transition-none motion-reduce:[animation:none]"
            >
              <InsightIcon size={16} weight="light" aria-hidden="true" className={cn("mt-0.5 shrink-0", INSIGHT_CLASS[insightTone])} />
              <span>{insight}</span>
            </p>
          ) : null}
          {meta ? <p className="font-dotmatrix text-[0.65rem] text-muted-foreground">{meta}</p> : null}
          {children}
        </div>
        {actions ? (
          <div className="flex min-w-0 shrink-0 flex-wrap items-center gap-1.5">{actions}</div>
        ) : null}
      </div>
    </div>
  )
}

export { ChartHeader }
