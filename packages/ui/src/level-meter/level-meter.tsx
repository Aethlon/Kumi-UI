import { cn } from "@kumi/utils"

import { levelMeterVariants, type LevelMeterVariantProps } from "./level-meter.variants"
import type { LevelMeterProps } from "./level-meter.types"

function segmentTone(position: number) {
  if (position < 0.65) return "bg-rx-emerald"
  if (position < 0.85) return "bg-rx-amber"
  return "bg-rx-rose"
}

function LevelMeter({
  value,
  label = "Level",
  segments = 12,
  showPercent = true,
  className,
  variant,
  size,
  ...props
}: LevelMeterProps & LevelMeterVariantProps) {
  const percent = Math.round(Math.min(100, Math.max(0, value)))
  const segmentCount = Math.max(1, Math.floor(segments))
  const filledCount = Math.round((percent / 100) * segmentCount)
  const band = percent < 35 ? "quiet" : percent < 75 ? "moderate" : "loud"

  return (
    <div
      data-slot="level-meter"
      role="meter"
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
      aria-valuetext={`${percent}% ${band} level`}
      data-band={band}
      className={cn(levelMeterVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-micro text-muted-foreground">
          {label}
          <span className="sr-only">, {band} level</span>
        </span>
        {showPercent ? (
          <span
            key={percent}
            className="s02-pop-in inline-block font-dotmatrix text-xs text-foreground tabular-nums motion-reduce:animate-none"
          >
            {percent}%
          </span>
        ) : null}
      </div>
      <div aria-hidden className="flex h-8 items-end gap-1">
        {Array.from({ length: segmentCount }, (_, index) => {
          const filled = index < filledCount
          const position = segmentCount === 1 ? 0 : index / (segmentCount - 1)
          const height = segmentCount === 1 ? 100 : 35 + position * 65
          return (
            <span
              key={index}
              data-filled={filled || undefined}
              data-segment={index}
              className={cn(
                "flex-1 rounded-[2px] transition-colors duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
                filled ? segmentTone(position) : "bg-muted",
              )}
              style={{ height: `${height}%`, transitionDelay: `${Math.min(index * 20, 160)}ms` }}
            />
          )
        })}
      </div>
    </div>
  )
}

export { LevelMeter }
