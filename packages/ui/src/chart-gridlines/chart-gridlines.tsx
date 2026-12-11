import { cn } from "@kumi/utils"

import { chartGridlinesVariants, type ChartGridlinesVariantProps } from "./chart-gridlines.variants"
import type { ChartGridlinesProps } from "./chart-gridlines.types"

function ChartGridlines({
  orientation = "horizontal",
  count = 4,
  labels,
  viewWidth = 400,
  viewHeight = 200,
  className,
  variant = "solid",
  size,
  children,
  ...props
}: ChartGridlinesProps & ChartGridlinesVariantProps) {
  const lineCount = Math.max(1, Math.round(count))
  const positions = Array.from({ length: lineCount }, (_, index) => (index + 1) / (lineCount + 1))
  const strokeOpacity = variant === "quiet" ? 0.45 : variant === "dashed" ? 0.7 : 0.9
  const dashArray = variant === "dashed" ? "4 4" : undefined
  const showHorizontal = orientation === "horizontal" || orientation === "both"
  const showVertical = orientation === "vertical" || orientation === "both"

  return (
    <svg
      data-slot="chart-gridlines"
      data-orientation={orientation}
      data-variant={variant}
      viewBox={`0 0 ${viewWidth} ${viewHeight}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      className={cn(chartGridlinesVariants({ variant, size }), className)}
      {...props}
    >
      {showHorizontal
        ? positions.map((ratio, index) => {
            const y = ratio * viewHeight
            return (
              <g
                key={`h-${index}`}
                data-gridline="horizontal"
                style={{ animationDelay: `${Math.min(index * 30, 240)}ms` }}
                className="[animation:s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:[animation:none]"
              >
                <line
                  x1="0"
                  y1={y}
                  x2={viewWidth}
                  y2={y}
                  stroke="var(--border)"
                  strokeOpacity={strokeOpacity}
                  strokeDasharray={dashArray}
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
                {labels?.[index] ? (
                  <text x={viewWidth - 4} y={y - 4} textAnchor="end" fontSize="10" className="fill-muted-foreground" data-gridline-label="">
                    {labels[index]}
                  </text>
                ) : null}
              </g>
            )
          })
        : null}
      {showVertical
        ? positions.map((ratio, index) => (
            <line
              key={`v-${index}`}
              data-gridline="vertical"
              style={{ animationDelay: `${Math.min(index * 30, 240)}ms` }}
              className="[animation:s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:[animation:none]"
              x1={ratio * viewWidth}
              y1="0"
              x2={ratio * viewWidth}
              y2={viewHeight}
              stroke="var(--border)"
              strokeOpacity={strokeOpacity}
              strokeDasharray={dashArray}
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          ))
        : null}
      {children}
    </svg>
  )
}

export { ChartGridlines }
