import * as React from "react"

import { CheckIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { colorSwatchPickerVariants, type ColorSwatchPickerVariantProps } from "./color-swatch-picker.variants"
import type { ColorSwatchOption, ColorSwatchPickerProps } from "./color-swatch-picker.types"

const DEFAULT_SWATCHES: ColorSwatchOption[] = [
  { value: "brand", label: "Brand", className: "bg-brand" },
  { value: "rx-sky", label: "Rx sky", className: "bg-rx-sky" },
  { value: "rx-emerald", label: "Rx emerald", className: "bg-rx-emerald" },
  { value: "rx-amber", label: "Rx amber", className: "bg-rx-amber" },
  { value: "rx-rose", label: "Rx rose", className: "bg-rx-rose" },
  { value: "rx-violet", label: "Rx violet", className: "bg-rx-violet" },
  { value: "rx-cyan", label: "Rx cyan", className: "bg-rx-cyan" },
  { value: "rx-orange", label: "Rx orange", className: "bg-rx-orange" },
  { value: "foreground", label: "Foreground", className: "bg-foreground" },
  { value: "muted-foreground", label: "Muted foreground", className: "bg-muted-foreground" },
  { value: "destructive", label: "Destructive", className: "bg-destructive" },
  { value: "accent", label: "Accent", className: "bg-accent" },
]

function ColorSwatchPicker({
  label = "Color",
  swatches = DEFAULT_SWATCHES,
  value,
  defaultValue,
  onValueChange,
  disabled = false,
  variant,
  size,
  className,
  id,
  ...props
}: ColorSwatchPickerProps & ColorSwatchPickerVariantProps) {
  const generatedId = React.useId()
  const groupId = id ?? generatedId
  const [internal, setInternal] = React.useState(defaultValue ?? "")
  const current = value ?? internal
  const btnRefs = React.useRef<Array<HTMLButtonElement | null>>([])
  const selected = swatches.find((s) => s.value === current)

  function select(next: string, focusIndex?: number) {
    if (disabled) return
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
    if (focusIndex !== undefined) btnRefs.current[focusIndex]?.focus()
  }

  function handleKeyDown(event: React.KeyboardEvent) {
    const idx = Math.max(0, swatches.findIndex((s) => s.value === current))
    let next = idx
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = Math.min(swatches.length - 1, idx + 1)
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = Math.max(0, idx - 1)
    else if (event.key === "Home") next = 0
    else if (event.key === "End") next = swatches.length - 1
    else return
    event.preventDefault()
    select(swatches[next].value, next)
  }

  return (
    <div data-slot="color-swatch-picker" className={cn(colorSwatchPickerVariants({ variant, size }), className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <span id={`${groupId}-label`} className="text-xs font-normal text-muted-foreground">{label}</span>
        <span aria-live="polite" className="flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground">
          {selected ? <span aria-hidden className={cn("inline-block size-3 rounded-sm border border-border/35", selected.className)} /> : null}
          {selected ? selected.value : "None selected"}
        </span>
      </div>
      <div role="radiogroup" aria-labelledby={`${groupId}-label`} onKeyDown={handleKeyDown} className="flex flex-wrap gap-1.5">
        {swatches.map((swatch, i) => {
          const active = swatch.value === current
          return (
            <button
              key={swatch.value}
              ref={(el) => { btnRefs.current[i] = el }}
              type="button"
              role="radio"
              aria-checked={active}
              aria-label={swatch.label}
              title={swatch.label}
              tabIndex={active || (current === "" && i === 0) ? 0 : -1}
              disabled={disabled}
              onClick={() => select(swatch.value)}
              className={cn(
                "relative inline-flex size-11 shrink-0 touch-manipulation items-center justify-center rounded-lg border border-border/35 outline-none transition-[transform,box-shadow] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:scale-105 active:scale-[0.98] focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50",
                swatch.className,
                active && "shadow-[0_0_0_2px_var(--card),0_0_0_4px_var(--ring)]",
              )}
            >
              {active ? (
                <span className="s02-check-pop flex motion-reduce:animate-none">
                  <CheckIcon aria-hidden className="size-4 text-primary-foreground" />
                </span>
              ) : null}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export { ColorSwatchPicker, DEFAULT_SWATCHES as DEFAULT_COLOR_SWATCHES }
