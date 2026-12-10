import { WifiHigh, WifiLow, WifiNone, WifiX } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { signalMeterVariants, type SignalMeterVariantProps } from "./signal-meter.variants"
import type { SignalMeterProps } from "./signal-meter.types"

function strengthFor(percent: number) {
  if (percent <= 0) return "No signal"
  if (percent <= 25) return "Weak"
  if (percent <= 50) return "Fair"
  if (percent <= 75) return "Good"
  return "Excellent"
}

function SignalMeter({
  value,
  label = "Signal",
  segments = 4,
  showStrength = true,
  className,
  variant,
  size,
  ...props
}: SignalMeterProps & SignalMeterVariantProps) {
  const percent = Math.round(Math.min(100, Math.max(0, value)))
  const segmentCount = Math.max(1, Math.floor(segments))
  const filledCount = Math.round((percent / 100) * segmentCount)
  const strength = strengthFor(percent)
  const filledClass = percent > 0 && percent <= 25 ? "bg-rx-amber" : "bg-brand"

  const StrengthIcon = percent <= 0 ? WifiX : percent <= 25 ? WifiLow : percent <= 50 ? WifiNone : WifiHigh

  return (
    <div
      data-slot="signal-meter"
      role="meter"
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
      aria-valuetext={`${strength}, ${percent}%`}
      className={cn(signalMeterVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-3">
        <span className="flex items-center gap-1.5 text-micro text-muted-foreground">
          <StrengthIcon size={16} weight="light" aria-hidden className="shrink-0" />
          {label}
        </span>
        <span className="flex items-baseline gap-2">
          {showStrength ? <span className="text-xs font-normal text-muted-foreground">{strength}</span> : null}
          <span className="font-dotmatrix text-xs text-foreground tabular-nums">{percent}%</span>
        </span>
      </div>
      <div aria-hidden className="flex h-6 items-end gap-1.5">
        {Array.from({ length: segmentCount }, (_, index) => {
          const filled = index < filledCount
          const height = segmentCount === 1 ? 100 : 35 + (index / (segmentCount - 1)) * 65
          return (
            <span
              key={index}
              data-filled={filled || undefined}
              data-segment={index}
              className={cn(
                "w-2 rounded-[2px] transition-colors duration-[var(--duration-layout)] ease-[var(--ease-smooth)]",
                filled ? filledClass : "bg-muted",
              )}
              style={{ height: `${height}%` }}
            />
          )
        })}
      </div>
    </div>
  )
}

export { SignalMeter }
