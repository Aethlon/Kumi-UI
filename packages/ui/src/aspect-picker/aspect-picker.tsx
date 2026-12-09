import * as React from "react"

import { cn } from "@kumi/utils"
import { aspectPickerVariants, type AspectPickerVariantProps } from "./aspect-picker.variants"
import { DEFAULT_ASPECT_OPTIONS, type AspectPickerProps } from "./aspect-picker.types"

function AspectPicker({
  className,
  variant,
  size,
  options = DEFAULT_ASPECT_OPTIONS,
  value,
  defaultValue = "1:1",
  onValueChange,
  disabled = false,
  ...props
}: AspectPickerProps & AspectPickerVariantProps) {
  const [internal, setInternal] = React.useState(defaultValue)
  const active = value ?? internal
  const selected = options.find((o) => o.id === active)

  function choose(id: string) {
    if (value === undefined) setInternal(id)
    onValueChange?.(id)
  }

  return (
    <div data-slot="aspect-picker" className={cn(aspectPickerVariants({ variant, size }), className)} {...props}>
      <div role="radiogroup" aria-label="Aspect ratio" aria-disabled={disabled || undefined} className="grid min-w-0 grid-cols-3 gap-2 sm:grid-cols-6">
        {options.map((option) => {
          const isSelected = active === option.id
          const scale = Math.min(52 / option.width, 36 / option.height)
          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-label={`Aspect ratio ${option.label}`}
              disabled={disabled}
              onClick={() => choose(option.id)}
              data-slot="aspect-picker-option"
              className={cn(
                "flex min-w-0 cursor-pointer flex-col items-center gap-2 rounded-lg border p-2 transition-[border-color,background-color,transform] duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
                isSelected ? "border-brand/60 bg-accent/60" : "border-border/35 bg-card hover:border-border hover:bg-accent/40",
              )}
            >
              <span className="flex h-11 w-full items-center justify-center" aria-hidden="true">
                <span
                  className={cn("rounded-[3px] border transition-colors duration-150", isSelected ? "border-brand bg-brand/20" : "border-muted-foreground/50 bg-muted/60")}
                  style={{ width: `${Math.max(10, option.width * scale)}px`, height: `${Math.max(10, option.height * scale)}px` }}
                />
              </span>
              <span className="font-dotmatrix text-xs text-foreground tabular-nums">{option.label}</span>
              {option.description ? <span className="truncate text-[0.65rem] font-normal text-muted-foreground">{option.description}</span> : null}
            </button>
          )
        })}
      </div>
      {selected ? (
        <p aria-live="polite" className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
          {selected.label} · {selected.width * 256} × {selected.height * 256} AT 256 BASE
        </p>
      ) : null}
    </div>
  )
}

export { AspectPicker }
