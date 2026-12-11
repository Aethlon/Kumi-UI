import * as React from "react"
import { Plus } from "@phosphor-icons/react"

import { MinusIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Input } from "../input/input"
import { quantityStepperVariants, type QuantityStepperVariantProps } from "./quantity-stepper.variants"
import type { QuantityStepperProps } from "./quantity-stepper.types"

function QuantityStepper({
  id, label = "Quantity", value, defaultValue = 1, min = 0, max = 99, step = 1,
  onValueChange, disabled, className, variant, size,
}: QuantityStepperProps & QuantityStepperVariantProps) {
  const reactId = React.useId()
  const inputId = id ?? reactId
  const clamp = (n: number) => Math.min(max, Math.max(min, n))
  const [internal, setInternal] = React.useState(() => clamp(defaultValue))
  const current = value ?? internal

  function update(next: number) {
    if (!Number.isFinite(next)) return
    const clamped = clamp(next)
    if (clamped === current) return
    if (value === undefined) setInternal(clamped)
    onValueChange?.(clamped)
  }

  return (
    <div data-slot="quantity-stepper" data-value={current} className={cn("grid gap-1.5", className)}>
      {label ? (
        <label htmlFor={inputId} className="text-sm font-normal text-foreground">
          {label}
        </label>
      ) : null}
      <div className={quantityStepperVariants({ variant, size })}>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label="Decrease quantity"
          disabled={disabled || current <= min}
          onClick={() => update(current - step)}
          className="active:scale-[0.95]"
        >
          <MinusIcon />
        </Button>
        <Input
          id={inputId}
          data-slot="quantity-stepper-input"
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          step={step}
          disabled={disabled}
          value={current}
          aria-label={label}
          onChange={(e) => update(Number(e.target.value))}
          className="min-h-11 w-14 bg-transparent px-1 text-center font-dotmatrix transition-[background-color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-transparent focus-visible:bg-transparent sm:min-h-7 pointer-coarse:min-h-11"
        />
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label="Increase quantity"
          disabled={disabled || current >= max}
          onClick={() => update(current + step)}
          className="active:scale-[0.95]"
        >
          <Plus size={16} weight="light" aria-hidden />
        </Button>
      </div>
    </div>
  )
}

export { QuantityStepper }
