import * as React from "react"

import { cn } from "@kumi/utils"

import { Input } from "../input/input"
import { priceRangeVariants, type PriceRangeVariantProps } from "./price-range.variants"
import type { PriceRangeProps, PriceRangeValue } from "./price-range.types"

function PriceRange({
  id, label = "Price range", minLimit = 0, maxLimit = 1000, step = 1,
  value, defaultValue, onValueChange, currency = "$", disabled, className, variant, size,
}: PriceRangeProps & PriceRangeVariantProps) {
  const reactId = React.useId()
  const baseId = id ?? reactId
  const minId = `${baseId}-min`
  const maxId = `${baseId}-max`
  const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n))
  const [internal, setInternal] = React.useState<PriceRangeValue>(() =>
    defaultValue
      ? { min: clamp(defaultValue.min, minLimit, maxLimit), max: clamp(defaultValue.max, minLimit, maxLimit) }
      : { min: minLimit, max: maxLimit },
  )
  const current: PriceRangeValue = value
    ? { min: clamp(value.min, minLimit, maxLimit), max: clamp(value.max, minLimit, maxLimit) }
    : internal
  const span = Math.max(1, maxLimit - minLimit)
  const fillLeft = ((current.min - minLimit) / span) * 100
  const fillWidth = ((current.max - current.min) / span) * 100

  function update(next: PriceRangeValue) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  return (
    <div
      data-slot="price-range"
      role="group"
      aria-label={label}
      className={cn(priceRangeVariants({ variant, size }), className)}
    >
      <span className="text-sm font-normal text-foreground">{label}</span>
      <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-2">
        <div className="grid gap-1">
          <label htmlFor={minId} className="text-xs font-normal text-muted-foreground">
            Min
          </label>
          <Input
            id={minId}
            type="number"
            inputMode="numeric"
            min={minLimit}
            max={current.max}
            step={step}
            disabled={disabled}
            value={current.min}
            onChange={(e) => {
              const n = Number(e.target.value)
              if (Number.isFinite(n)) update({ ...current, min: clamp(n, minLimit, current.max) })
            }}
            className="min-h-11 font-dotmatrix sm:min-h-9"
          />
        </div>
        <span aria-hidden className="pb-2.5 text-muted-foreground">
          –
        </span>
        <div className="grid gap-1">
          <label htmlFor={maxId} className="text-xs font-normal text-muted-foreground">
            Max
          </label>
          <Input
            id={maxId}
            type="number"
            inputMode="numeric"
            min={current.min}
            max={maxLimit}
            step={step}
            disabled={disabled}
            value={current.max}
            onChange={(e) => {
              const n = Number(e.target.value)
              if (Number.isFinite(n)) update({ ...current, max: clamp(n, current.min, maxLimit) })
            }}
            className="min-h-11 font-dotmatrix sm:min-h-9"
          />
        </div>
      </div>
      <div aria-hidden className="relative h-1 rounded-full bg-muted">
        <div
          data-slot="price-range-fill"
          className="absolute top-0 h-full rounded-full bg-brand transition-[left,width] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
          style={{ left: `${fillLeft}%`, width: `${fillWidth}%` }}
        />
      </div>
      <p
        key={`${current.min}-${current.max}`}
        role="status"
        data-slot="price-range-readout"
        className="s02-pop-in w-fit font-dotmatrix text-xs text-muted-foreground"
        style={{ animationDuration: "150ms" }}
      >
        {currency}
        {current.min.toLocaleString("en-US")} – {currency}
        {current.max.toLocaleString("en-US")}
      </p>
    </div>
  )
}

export { PriceRange }
