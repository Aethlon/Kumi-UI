import * as React from "react"

import { cn } from "@kumi/utils"

import { Input } from "../input/input"
import { durationInputVariants, type DurationInputVariantProps } from "./duration-input.variants"
import type { DurationInputProps } from "./duration-input.types"

function split(totalSeconds: number) {
  const t = Math.max(0, Math.floor(totalSeconds))
  return { hours: Math.floor(t / 3600), minutes: Math.floor((t % 3600) / 60), seconds: t % 60 }
}

function format(totalSeconds: number): string {
  const { hours, minutes, seconds } = split(totalSeconds)
  const parts: string[] = []
  if (hours > 0) parts.push(`${hours}h`)
  if (minutes > 0 || hours > 0) parts.push(`${minutes}m`)
  parts.push(`${seconds}s`)
  return parts.join(" ")
}

function DurationInput({
  label = "Duration",
  value,
  defaultValue = 0,
  onValueChange,
  showSeconds = true,
  disabled = false,
  variant,
  size,
  className,
  id,
  ...props
}: DurationInputProps & DurationInputVariantProps) {
  const generatedId = React.useId()
  const baseId = id ?? generatedId
  const [internal, setInternal] = React.useState(defaultValue)
  const current = value ?? internal
  const { hours, minutes, seconds } = split(current)

  function emit(totalSeconds: number) {
    if (disabled) return
    const next = Math.max(0, Math.round(totalSeconds))
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  function segment(nextHours: number, nextMinutes: number, nextSeconds: number) {
    emit(nextHours * 3600 + nextMinutes * 60 + nextSeconds)
  }

  const segmentLabel = "text-xs font-normal text-muted-foreground"
  const inputClass = "min-h-11 w-full text-center font-dotmatrix sm:min-h-9"

  return (
    <div data-slot="duration-input" className={cn(durationInputVariants({ variant, size }), className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor={`${baseId}-hours`} className="text-xs font-normal text-muted-foreground">{label}</label>
        <span aria-live="polite" className="inline-flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground">
          <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-rx-sky" />
          {format(current)} · {current}s
        </span>
      </div>
      <div className="flex items-end gap-2" role="group" aria-label={label}>
        <div className="grid min-w-0 flex-1 gap-1">
          <label htmlFor={`${baseId}-hours`} className={segmentLabel}>Hours</label>
          <Input
            id={`${baseId}-hours`}
            type="number" inputMode="numeric" min={0} step={1}
            value={hours} disabled={disabled}
            onChange={(e) => segment(Math.max(0, Number(e.target.value) || 0), minutes, seconds)}
            className={inputClass}
          />
        </div>
        <span aria-hidden className="pb-2.5 font-dotmatrix text-muted-foreground">:</span>
        <div className="grid min-w-0 flex-1 gap-1">
          <label htmlFor={`${baseId}-minutes`} className={segmentLabel}>Minutes</label>
          <Input
            id={`${baseId}-minutes`}
            type="number" inputMode="numeric" min={0} max={59} step={1}
            value={minutes} disabled={disabled}
            onChange={(e) => segment(hours, Math.min(59, Math.max(0, Number(e.target.value) || 0)), seconds)}
            className={inputClass}
          />
        </div>
        {showSeconds ? (
          <>
            <span aria-hidden className="pb-2.5 font-dotmatrix text-muted-foreground">:</span>
            <div className="grid min-w-0 flex-1 gap-1">
              <label htmlFor={`${baseId}-seconds`} className={segmentLabel}>Seconds</label>
              <Input
                id={`${baseId}-seconds`}
                type="number" inputMode="numeric" min={0} max={59} step={1}
                value={seconds} disabled={disabled}
                onChange={(e) => segment(hours, minutes, Math.min(59, Math.max(0, Number(e.target.value) || 0)))}
                className={inputClass}
              />
            </div>
          </>
        ) : null}
      </div>
    </div>
  )
}

export { DurationInput }
