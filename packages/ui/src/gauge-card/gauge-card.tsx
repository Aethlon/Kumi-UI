import { cn } from "@kumi/utils"

import { Gauge } from "../gauge/gauge"
import { gaugeCardVariants, type GaugeCardVariantProps } from "./gauge-card.variants"
import type { GaugeCardProps } from "./gauge-card.types"

function formatValue(value: number) {
  return Number.isInteger(value) ? String(value) : String(Math.round(value * 10) / 10)
}

function GaugeCard({
  label,
  value,
  min = 0,
  max = 100,
  unit,
  rows,
  footer,
  className,
  variant,
  size,
  ...props
}: GaugeCardProps & GaugeCardVariantProps) {
  const range = max - min
  const clampedValue = Math.min(max, Math.max(min, value))
  const percent = range > 0 ? ((clampedValue - min) / range) * 100 : 0

  return (
    <div
      data-slot="gauge-card"
      className={cn(gaugeCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-micro text-muted-foreground">{label}</p>
        <p className="font-dotmatrix text-sm text-foreground tabular-nums">
          {formatValue(clampedValue)}
          {unit ? <span className="text-xs text-muted-foreground">{unit}</span> : null}
        </p>
      </div>
      <div className="flex justify-center">
        <Gauge value={percent} label={label} />
      </div>
      {rows && rows.length > 0 ? (
        <dl className="divide-y divide-border/35 border-t border-border/35">
          {rows.map((row) => (
            <div key={row.label} className="flex items-baseline justify-between gap-3 py-1.5 first:pt-2.5">
              <dt className="text-xs font-normal text-muted-foreground">{row.label}</dt>
              <dd className="font-dotmatrix text-xs text-foreground tabular-nums">{row.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      {footer ? <div className="border-t border-border/35 pt-2">{footer}</div> : null}
    </div>
  )
}

export { GaugeCard }
