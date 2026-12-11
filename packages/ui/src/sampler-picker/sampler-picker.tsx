import * as React from "react"

import { cn } from "@kumi/utils"
import { Badge } from "../badge/badge"
import { samplerPickerVariants, type SamplerPickerVariantProps } from "./sampler-picker.variants"
import { DEFAULT_SAMPLER_OPTIONS, type SamplerPickerProps } from "./sampler-picker.types"

function SamplerPicker({
  className,
  variant,
  size,
  options = DEFAULT_SAMPLER_OPTIONS,
  value,
  defaultValue = "dpm2m-karras",
  onValueChange,
  disabled = false,
  ...props
}: SamplerPickerProps & SamplerPickerVariantProps) {
  const [internal, setInternal] = React.useState(defaultValue)
  const active = value ?? internal

  function choose(id: string) {
    if (value === undefined) setInternal(id)
    onValueChange?.(id)
  }

  return (
    <div data-slot="sampler-picker" className={cn(samplerPickerVariants({ variant, size }), className)} {...props}>
      <div role="radiogroup" aria-label="Sampler" aria-disabled={disabled || undefined} className="flex min-w-0 flex-col gap-1.5">
        {options.map((option) => {
          const selected = active === option.id
          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={option.label}
              disabled={disabled}
              data-slot="sampler-picker-option"
              onClick={() => choose(option.id)}
              className={cn(
                "flex min-h-11 min-w-0 cursor-pointer items-start gap-2.5 rounded-lg border p-3 text-left transition-[border-color,background-color,transform] duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.99] disabled:pointer-events-none disabled:opacity-50",
                selected ? "border-brand/60 bg-accent/60" : "border-border/35 bg-card hover:border-border hover:bg-accent/40",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border transition-colors duration-150",
                  selected ? "border-brand" : "border-border",
                )}
              >
                <span
                  className={cn(
                    "size-2 rounded-full bg-brand transition-transform duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                    selected ? "scale-100" : "scale-0",
                  )}
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-1.5">
                  <span className="text-sm font-normal text-foreground">{option.label}</span>
                  {option.speed ? (
                    <Badge variant="outline" className="font-dotmatrix uppercase">{option.speed}</Badge>
                  ) : null}
                </span>
                <span className="mt-0.5 block text-xs font-normal text-muted-foreground">{option.description}</span>
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export { SamplerPicker }
