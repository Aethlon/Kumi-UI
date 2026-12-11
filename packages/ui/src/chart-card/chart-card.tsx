import { ChartLineIcon as ChartLine } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { chartCardVariants, type ChartCardVariantProps } from "./chart-card.variants"
import type { ChartCardProps } from "./chart-card.types"

function ChartCard({
  title,
  description,
  meta,
  actions,
  footer,
  emptyTitle = "No chart data",
  emptyDescription = "Pass a chart as children to render it inside this shell.",
  className,
  variant,
  size,
  children,
  ...props
}: ChartCardProps & ChartCardVariantProps) {
  const hasHeader = Boolean(title || description || meta || actions)
  return (
    <div
      data-slot="chart-card"
      data-empty={children ? undefined : true}
      className={cn(chartCardVariants({ variant, size }), className)}
      {...props}
    >
      {hasHeader ? (
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex min-w-0 flex-col gap-0.5">
            {title ? (
              <div className="flex flex-wrap items-baseline gap-2">
                <h3 data-slot="chart-card-title" className="text-base font-semibold text-foreground">
                  {title}
                </h3>
                {meta ? <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">{meta}</span> : null}
              </div>
            ) : meta ? (
              <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">{meta}</span>
            ) : null}
            {description ? <p className="text-sm font-normal text-muted-foreground">{description}</p> : null}
          </div>
          {actions ? (
            <div className="flex min-w-0 shrink-0 flex-wrap items-center gap-1.5">{actions}</div>
          ) : null}
        </div>
      ) : null}
      <div
        className={cn(
          "min-w-0 [animation:s02-fade-in_240ms_var(--ease-smooth)_both] motion-reduce:[animation:none]",
          hasHeader && "mt-3",
        )}
      >
        {children ?? (
          <div className="flex flex-col items-center gap-1.5 rounded-lg border border-dashed border-border/35 px-4 py-8 text-center">
            <ChartLine size={28} weight="light" aria-hidden="true" className="text-muted-foreground" />
            <p className="text-sm font-normal text-foreground">{emptyTitle}</p>
            <p className="max-w-64 text-xs font-normal text-muted-foreground">{emptyDescription}</p>
          </div>
        )}
      </div>
      {footer ? <div className="mt-3 border-t border-border/35 pt-3">{footer}</div> : null}
    </div>
  )
}

export { ChartCard }
