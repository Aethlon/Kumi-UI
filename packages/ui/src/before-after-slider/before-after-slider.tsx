import * as React from "react"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Kbd } from "../kbd/kbd"
import { Slider } from "../slider/slider"
import { beforeAfterSliderVariants } from "./before-after-slider.variants"
import type { BeforeAfterSliderProps } from "./before-after-slider.types"

function clamp(value: number) {
  return Math.min(100, Math.max(0, value))
}

function BeforeAfterSlider({
  before,
  after,
  label = "Before and after",
  defaultValue = 50,
  value: controlledValue,
  onValueChange,
  step = 1,
  showLabels = true,
  aspect = "video",
  tone = "default",
  className,
  ...props
}: BeforeAfterSliderProps) {
  const [internalValue, setInternalValue] = React.useState(() => clamp(defaultValue))
  const value = clamp(controlledValue ?? internalValue)
  const beforeLabel = before.label ?? "Before"
  const afterLabel = after.label ?? "After"

  const setValue = React.useCallback(
    (next: number) => {
      const clamped = clamp(next)
      if (controlledValue === undefined) setInternalValue(clamped)
      onValueChange?.(clamped)
    },
    [controlledValue, onValueChange],
  )

  return (
    <div
      data-slot="before-after-slider"
      className={cn(beforeAfterSliderVariants({ tone, aspect }), className)}
      {...props}
    >
      <div
        data-slot="before-after-slider-stage"
        role="img"
        aria-label={`${label}: ${beforeLabel} on the left, ${afterLabel} on the right`}
        className="relative w-full min-w-0 overflow-hidden rounded-lg border border-border/35 bg-muted"
      >
        <img
          src={after.src}
          alt=""
          draggable={false}
          style={after.filter ? { filter: after.filter } : undefined}
          className="absolute inset-0 size-full object-cover"
        />
        <img
          src={before.src}
          alt=""
          draggable={false}
          style={{
            clipPath: `inset(0 ${100 - value}% 0 0)`,
            ...(before.filter ? { filter: before.filter } : {}),
          }}
          className="absolute inset-0 size-full object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 z-10 w-0.5 -translate-x-1/2 bg-foreground"
          style={{ left: `${value}%` }}
        />
        {showLabels ? (
          <>
            <Badge
              variant="secondary"
              className="absolute top-2 left-2 z-10 max-w-[45%] truncate shadow-[var(--shadow-surface)]"
            >
              {beforeLabel}
            </Badge>
            <Badge
              variant="secondary"
              className="absolute top-2 right-2 z-10 max-w-[45%] truncate shadow-[var(--shadow-surface)]"
            >
              {afterLabel}
            </Badge>
          </>
        ) : null}
      </div>

      <div className="flex flex-col gap-2 px-0.5">
        <div className="flex min-w-0 items-center gap-3">
          <Slider
            aria-label="Before and after position"
            value={[value]}
            min={0}
            max={100}
            step={step}
            onValueChange={(next) =>
              setValue(Array.isArray(next) ? (next[0] ?? 0) : next)
            }
            className="min-w-0 flex-1"
          />
          <Badge variant="outline" className="shrink-0 font-dotmatrix tabular-nums">
            {Math.round(value)}%
          </Badge>
        </div>
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-normal text-muted-foreground">
          <span>
            {beforeLabel} / {afterLabel} — move with
          </span>
          <Kbd>←</Kbd>
          <Kbd>→</Kbd>
          <span>or drag the thumb.</span>
        </p>
        <p className="sr-only">
          {before.alt} compared with {after.alt}.
        </p>
      </div>
    </div>
  )
}

export { BeforeAfterSlider }
