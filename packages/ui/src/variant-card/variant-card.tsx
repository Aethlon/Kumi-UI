import * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { CheckIcon as Check, MinusIcon as Minus, PlusIcon as Plus } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { ProgressIndicator, ProgressTrack } from "../progress/progress"
import { variantCardVariants, type VariantCardVariantProps } from "./variant-card.variants"
import type { VariantCardProps, VariantCardTone } from "./variant-card.types"

const TONE_FILL: Record<VariantCardTone, string> = {
  brand: "bg-brand",
  sky: "bg-rx-sky",
  emerald: "bg-rx-emerald",
  amber: "bg-rx-amber",
  violet: "bg-rx-violet",
  muted: "bg-muted-foreground/60",
}

const TONE_TEXT: Record<VariantCardTone, string> = {
  brand: "text-brand",
  sky: "text-rx-sky",
  emerald: "text-rx-emerald",
  amber: "text-rx-amber",
  violet: "text-rx-violet",
  muted: "text-muted-foreground",
}

function clampWeight(value: number) {
  return Math.min(100, Math.max(0, Math.round(value)))
}

function VariantCard({
  name,
  slot,
  description,
  weight,
  defaultWeight = 50,
  metric,
  metricValue,
  tone = "brand",
  selected = false,
  disabled,
  onSelect,
  onWeightChange,
  className,
  variant,
  size,
  ...props
}: VariantCardProps & VariantCardVariantProps) {
  const [internalWeight, setInternalWeight] = React.useState(() => clampWeight(defaultWeight))
  const currentWeight = clampWeight(weight ?? internalWeight)
  const glyph = slot ?? name.trim().charAt(0).toUpperCase() ?? "V"

  function step(delta: number) {
    const next = clampWeight(currentWeight + delta)
    if (weight === undefined) setInternalWeight(next)
    onWeightChange?.(next)
  }

  const resolvedVariant = selected && variant === undefined ? "selected" : variant

  return (
    <div
      data-slot="variant-card"
      data-selected={selected ? "true" : "false"}
      className={cn(variantCardVariants({ variant: resolvedVariant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-2.5">
          <span
            aria-hidden
            className={cn(
              "flex size-9 shrink-0 items-center justify-center rounded-lg border border-border/35 bg-muted/50 font-dotmatrix text-sm transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              TONE_TEXT[tone],
            )}
          >
            {glyph}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-normal text-foreground">{name}</p>
            {description ? (
              <p className="mt-0.5 truncate text-xs font-normal text-muted-foreground">{description}</p>
            ) : null}
          </div>
        </div>
        <Badge variant="outline" className="h-5 shrink-0 rounded-md px-1.5 py-0">
          <span key={currentWeight} className="s02-check-pop inline-block font-dotmatrix text-[0.65rem] leading-none tabular-nums transition-colors duration-200 ease-[var(--ease-snappy)]">
            {currentWeight}% WEIGHT
          </span>
        </Badge>
      </div>

      <ProgressPrimitive.Root
        value={currentWeight}
        min={0}
        max={100}
        aria-label={`${name} traffic weight`}
        aria-valuetext={`${currentWeight}% of traffic`}
        className="w-full"
      >
        <ProgressTrack className="h-2">
          <ProgressIndicator
            className={cn(
              TONE_FILL[tone],
              "transition-[width,background-color] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none [&>span]:hidden",
            )}
          />
        </ProgressTrack>
      </ProgressPrimitive.Root>

      <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <Button
            type="button"
            size="icon-xs"
            variant="outline"
            aria-label={`Decrease ${name} weight by 5`}
            disabled={disabled || currentWeight <= 0}
            onClick={() => step(-5)}
            className="min-h-11 min-w-11 transition-[transform,background-color,color] duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.92] disabled:opacity-50 motion-reduce:transition-none sm:min-h-0 sm:min-w-0"
          >
            <Minus size={12} weight="light" aria-hidden />
          </Button>
          <span aria-live="polite" className="font-dotmatrix text-sm whitespace-nowrap text-foreground tabular-nums">
            <span key={currentWeight} className="s02-check-pop inline-block">
              {currentWeight}%
            </span>
          </span>
          <Button
            type="button"
            size="icon-xs"
            variant="outline"
            aria-label={`Increase ${name} weight by 5`}
            disabled={disabled || currentWeight >= 100}
            onClick={() => step(5)}
            className="min-h-11 min-w-11 transition-[transform,background-color,color] duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.92] disabled:opacity-50 motion-reduce:transition-none sm:min-h-0 sm:min-w-0"
          >
            <Plus size={12} weight="light" aria-hidden />
          </Button>
        </div>
        {metric ? (
          <p className="font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
            {metric.toUpperCase()}
            {metricValue ? <span className="text-foreground"> / {metricValue}</span> : null}
          </p>
        ) : null}
      </div>

      {onSelect ? (
        <Button
          type="button"
          size="sm"
          variant={selected ? "default" : "secondary"}
          aria-pressed={selected}
          disabled={disabled}
          onClick={() => onSelect(!selected)}
          className="min-h-11 w-fit gap-1.5 transition-[transform,background-color,color] duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none sm:min-h-8"
        >
          {selected ? <Check size={14} weight="light" aria-hidden className="s02-check-pop" /> : null}
          {selected ? "Selected" : "Select variant"}
        </Button>
      ) : null}
    </div>
  )
}

export { VariantCard }
