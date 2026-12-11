import * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { MinusIcon as Minus, PlusIcon as Plus, RocketIcon as Rocket } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { ProgressIndicator, ProgressTrack } from "../progress/progress"
import { rolloutBarVariants, type RolloutBarVariantProps } from "./rollout-bar.variants"
import type { RolloutBarProps } from "./rollout-bar.types"

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, Math.round(value)))
}

function statusFor(value: number, min: number, max: number) {
  if (value <= min) return "PAUSED"
  if (value >= max) return "FULLY ROLLED OUT"
  return "ROLLING OUT"
}

function RolloutBar({
  label = "Checkout v2 rollout",
  environment = "production",
  value,
  defaultValue = 25,
  step = 5,
  min = 0,
  max = 100,
  disabled,
  onValueChange,
  className,
  variant,
  size,
  ...props
}: RolloutBarProps & RolloutBarVariantProps) {
  const [internalValue, setInternalValue] = React.useState(() => clamp(defaultValue, min, max))
  const current = clamp(value ?? internalValue, min, max)
  const status = statusFor(current, min, max)
  const presets = [min, 25, 50, max].filter((preset, index, all) => all.indexOf(preset) === index)

  function set(nextValue: number) {
    const next = clamp(nextValue, min, max)
    if (value === undefined) setInternalValue(next)
    onValueChange?.(next)
  }

  return (
    <div data-slot="rollout-bar" data-status={status} className={cn(rolloutBarVariants({ variant, size }), className)} {...props}>
      <div className="flex min-w-0 items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <Rocket size={18} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <p className="truncate text-sm font-normal text-foreground">{label}</p>
          {environment ? (
            <Badge variant="outline" className="h-5 shrink-0 rounded-md px-1.5 py-0">
              <span className="font-dotmatrix text-[0.65rem] leading-none">{environment}</span>
            </Badge>
          ) : null}
        </div>
        <span aria-live="polite" className="shrink-0 font-dotmatrix text-lg leading-none text-foreground tabular-nums">
          {current}%
        </span>
      </div>

      <ProgressPrimitive.Root
        value={current}
        min={min}
        max={max}
        aria-label={`${label} rollout`}
        aria-valuetext={`${current}% rolled out, ${status.toLowerCase()}`}
        className="w-full"
      >
        <ProgressTrack className="h-2.5">
          <ProgressIndicator
            className={cn(
              current >= max ? "bg-rx-emerald" : "bg-brand",
              "motion-reduce:transition-none [&>span]:hidden",
            )}
          />
        </ProgressTrack>
      </ProgressPrimitive.Root>

      <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
        <p
          aria-live="polite"
          className={cn(
            "font-dotmatrix text-xs tabular-nums",
            status === "FULLY ROLLED OUT" ? "text-rx-emerald" : status === "PAUSED" ? "text-muted-foreground" : "text-brand",
          )}
        >
          {status}
        </p>
        <div className="flex items-center gap-1.5">
          <Button
            type="button"
            size="icon-xs"
            variant="outline"
            className="min-h-11 min-w-11"
            aria-label={`Decrease rollout by ${step}`}
            disabled={disabled || current <= min}
            onClick={() => set(current - step)}
          >
            <Minus size={12} weight="light" aria-hidden />
          </Button>
          {presets.map((preset) => (
            <Button
              key={preset}
              type="button"
              size="xs"
              variant={preset === current ? "default" : "ghost"}
              aria-pressed={preset === current}
              aria-label={`Set rollout to ${preset}%`}
              disabled={disabled}
              onClick={() => set(preset)}
              className="min-h-11 min-w-11 font-dotmatrix tabular-nums"
            >
              {preset}%
            </Button>
          ))}
          <Button
            type="button"
            size="icon-xs"
            variant="outline"
            className="min-h-11 min-w-11"
            aria-label={`Increase rollout by ${step}`}
            disabled={disabled || current >= max}
            onClick={() => set(current + step)}
          >
            <Plus size={12} weight="light" aria-hidden />
          </Button>
        </div>
      </div>
    </div>
  )
}

export { RolloutBar }
