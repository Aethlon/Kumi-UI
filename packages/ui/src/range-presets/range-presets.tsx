import * as React from "react"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { rangePresetsVariants, type RangePresetsVariantProps } from "./range-presets.variants"
import type { RangePresetsProps, RangePreset } from "./range-presets.types"

const DEFAULT_PRESETS: RangePreset[] = [
  { id: "under-50", label: "Under $50", min: 0, max: 50 },
  { id: "50-100", label: "$50–$100", min: 50, max: 100 },
  { id: "100-250", label: "$100–$250", min: 100, max: 250 },
  { id: "250-plus", label: "$250+", min: 250, max: 1000 },
]

function RangePresets({
  id, label = "Price", presets = DEFAULT_PRESETS, value, defaultValue = "",
  onValueChange, onChange, disabled, className, variant, size,
}: RangePresetsProps & RangePresetsVariantProps) {
  const [internal, setInternal] = React.useState(defaultValue)
  const current = value ?? internal
  const selected = presets.find((p) => p.id === current)
  return (
    <div id={id} data-slot="range-presets" className={cn(rangePresetsVariants({ variant, size }), className)}>
      <span className="text-sm font-normal text-foreground">{label}</span>
      <div role="group" aria-label={label} className="flex flex-wrap gap-1.5">
        {presets.map((preset) => {
          const isSelected = preset.id === current
          return (
            <Button
              key={preset.id}
              type="button"
              size="sm"
              variant={isSelected ? "secondary" : "ghost"}
              aria-pressed={isSelected}
              disabled={disabled}
              onClick={() => {
                if (value === undefined) setInternal(preset.id)
                onValueChange?.(preset)
                onChange?.(preset)
              }}
              className={cn(
                "pointer-coarse:min-h-11 rounded-full px-3 transition-[background-color,color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                isSelected && "bg-brand/10 text-brand ring-1 ring-brand/40 hover:bg-brand/10",
              )}
            >
              {preset.label}
            </Button>
          )
        })}
      </div>
      <div
        data-slot="range-presets-readout-reveal"
        aria-hidden={!selected || undefined}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
          selected ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <p role="status" className="min-h-0 overflow-hidden font-dotmatrix text-xs text-muted-foreground">
          {selected ? `${selected.min.toLocaleString("en-US")} – ${selected.max.toLocaleString("en-US")}` : " "}
        </p>
      </div>
    </div>
  )
}

export { RangePresets }
