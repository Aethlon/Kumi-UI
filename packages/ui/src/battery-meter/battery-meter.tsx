import { ZapIcon as Lightning } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { batteryMeterVariants, type BatteryMeterVariantProps } from "./battery-meter.variants"
import type { BatteryMeterProps } from "./battery-meter.types"

function toneClass(percent: number) {
  if (percent <= 20) return "bg-rx-rose"
  if (percent <= 50) return "bg-rx-amber"
  return "bg-rx-emerald"
}

function BatteryMeter({
  value,
  label = "Battery",
  segments = 5,
  charging = false,
  showPercent = true,
  className,
  variant,
  size,
  ...props
}: BatteryMeterProps & BatteryMeterVariantProps) {
  const percent = Math.round(Math.min(100, Math.max(0, value)))
  const segmentCount = Math.max(1, Math.floor(segments))
  const filledCount = Math.round((percent / 100) * segmentCount)
  const tone = toneClass(percent)

  return (
    <div
      data-slot="battery-meter"
      role="meter"
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
      aria-valuetext={`${percent}%${charging ? ", charging" : ""}`}
      data-charging={charging || undefined}
      data-low={percent <= 20 || undefined}
      className={cn(batteryMeterVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-3">
        <span className="flex items-center gap-1.5 text-micro text-muted-foreground">
          {charging ? (
            <Lightning size={14} weight="light" aria-hidden className="shrink-0 text-rx-amber" />
          ) : null}
          {label}
        </span>
        <span className="flex items-baseline gap-2">
          {charging ? (
            <span className="text-xs font-normal text-muted-foreground">Charging</span>
          ) : null}
          {showPercent ? (
            <span className="font-dotmatrix text-xs text-foreground tabular-nums">{percent}%</span>
          ) : null}
        </span>
      </div>
      <div aria-hidden className="flex items-center gap-1">
        <div className="flex flex-1 gap-1 rounded-md border border-border/35 bg-muted/40 p-1">
          {Array.from({ length: segmentCount }, (_, index) => {
            const filled = index < filledCount
            return (
              <span
                key={index}
                data-filled={filled || undefined}
                data-segment={index}
                className={cn(
                  "h-3.5 flex-1 rounded-[2px] transition-[background-color,opacity] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
                  filled ? tone : "bg-muted",
                  charging && filled && "s02-breathe",
                )}
              />
            )
          })}
        </div>
        <span className="h-3 w-1 shrink-0 rounded-r-sm bg-border" />
      </div>
    </div>
  )
}

export { BatteryMeter }
