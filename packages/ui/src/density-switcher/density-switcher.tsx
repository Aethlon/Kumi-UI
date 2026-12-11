import * as React from "react"

import { cn } from "@kumi/utils"
import { ToggleGroup, ToggleGroupItem } from "../toggle-group/toggle-group"
import { densitySwitcherVariants, type DensitySwitcherVariantProps } from "./density-switcher.variants"
import type { Density, DensitySwitcherProps } from "./density-switcher.types"

const OPTIONS: { value: Density; label: string; code: string }[] = [
  { value: "comfortable", label: "Comfortable", code: "COMF" },
  { value: "cozy", label: "Cozy", code: "COZY" },
  { value: "compact", label: "Compact", code: "COMP" },
]

/* Segmented row-density switcher. Controlled via `value`/`onValueChange`
   or uncontrolled via `defaultValue`. The active item carries
   `aria-pressed` and a dotmatrix code; re-clicking it is a no-op. */
function DensitySwitcher({
  value,
  defaultValue = "comfortable",
  onValueChange,
  label = "Density",
  disabled = false,
  variant,
  size,
  id,
  className,
}: DensitySwitcherProps & DensitySwitcherVariantProps) {
  const [internal, setInternal] = React.useState<Density>(defaultValue)
  const current = value ?? internal

  function select(next: Density) {
    if (next === current) return
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  return (
    <div
      data-slot="density-switcher"
      id={id}
      className={cn(densitySwitcherVariants({ variant, size }), className)}
    >
      <ToggleGroup
        aria-label={label}
        variant="outline"
        size={size === "sm" ? "sm" : "default"}
        value={[current]}
        disabled={disabled}
        onValueChange={(values) => {
          const next = values[0] as Density | undefined
          if (next) select(next)
        }}
        className="flex-wrap"
      >
        {OPTIONS.map(({ value: optionValue, label: optionLabel, code }) => (
          <ToggleGroupItem
            key={optionValue}
            value={optionValue}
            aria-label={optionLabel}
            title={optionLabel}
            className="min-h-11 transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 sm:min-h-9"
          >
            <span
              aria-hidden
              className={cn(
                "size-1.5 shrink-0 rounded-full transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                optionValue === current ? "bg-brand" : "bg-transparent",
              )}
            />
            <span aria-hidden className="font-dotmatrix text-xs">
              {code}
            </span>
            <span className="hidden sm:inline">{optionLabel}</span>
            <span className="sr-only sm:hidden">{optionLabel}</span>
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  )
}

export { DensitySwitcher }
