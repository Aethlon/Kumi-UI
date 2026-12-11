import * as React from "react"
import { CheckIcon as Check } from "@kumi/icons"

import { cn } from "@kumi/utils"
import { Badge } from "../badge/badge"
import { modelPickerGenVariants, type ModelPickerGenVariantProps } from "./model-picker-gen.variants"
import { DEFAULT_MODEL_OPTIONS, type ModelPickerGenProps } from "./model-picker-gen.types"

function ModelPickerGen({
  className,
  variant,
  size,
  options = DEFAULT_MODEL_OPTIONS,
  value,
  defaultValue = "illustrious-xl",
  onValueChange,
  vramBudgetGb,
  disabled = false,
  ...props
}: ModelPickerGenProps & ModelPickerGenVariantProps) {
  const [internal, setInternal] = React.useState(defaultValue)
  const active = value ?? internal

  function choose(id: string) {
    if (value === undefined) setInternal(id)
    onValueChange?.(id)
  }

  return (
    <div data-slot="model-picker-gen" className={cn(modelPickerGenVariants({ variant, size }), className)} {...props}>
      <div role="radiogroup" aria-label="Generation model" aria-disabled={disabled || undefined} className="flex min-w-0 flex-col gap-1.5">
        {options.map((option) => {
          const selected = active === option.id
          const exceeds = vramBudgetGb !== undefined && option.vramGb > vramBudgetGb
          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={`${option.label}${exceeds ? ", exceeds VRAM budget" : ""}`}
              disabled={disabled}
              data-slot="model-picker-gen-option"
              onClick={() => choose(option.id)}
              className={cn(
                "flex min-h-11 min-w-0 cursor-pointer flex-wrap items-center gap-x-2.5 gap-y-1 rounded-lg border px-3 py-2.5 text-left transition-[border-color,background-color,transform] duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.99] disabled:pointer-events-none disabled:opacity-50",
                selected ? "border-brand/60 bg-accent/60" : "border-border/35 bg-card hover:border-border hover:bg-accent/40",
              )}
            >
              <span className="min-w-0 flex-1 basis-40">
                <span className="flex min-w-0 items-center gap-1.5">
                  <span className="truncate text-sm font-normal text-foreground">{option.label}</span>
                  {selected ? <Check size={16} weight="light" aria-hidden className="s02-check-pop shrink-0 text-brand motion-reduce:animate-none" /> : null}
                </span>
                {option.provider ? (
                  <span className="block truncate text-xs font-normal text-muted-foreground">{option.provider}</span>
                ) : null}
              </span>
              <span className="flex shrink-0 flex-col items-end gap-0.5 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                <span>{option.sizeGb.toFixed(1)} GB · {option.vramGb} GB VRAM</span>
                {exceeds ? <span className="text-rx-rose">EXCEEDS {vramBudgetGb} GB BUDGET</span> : null}
              </span>
              {exceeds ? <Badge variant="destructive" className="font-dotmatrix uppercase">Over budget</Badge> : null}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export { ModelPickerGen }
