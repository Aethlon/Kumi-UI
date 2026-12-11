"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"
import { RulerIcon } from "@phosphor-icons/react"
import { Label } from "../label/label"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "../select/select"


const unitSelectVariants = cva("grid w-full max-w-sm gap-1.5 font-normal", {
  variants: {
    size: {
      sm: "gap-1",
      default: "",
    },
  },
  defaultVariants: { size: "default" },
})

export type UnitSelectVariantProps = VariantProps<typeof unitSelectVariants>

export interface UnitOption {
  /** Stable unit code, e.g. "kg". */
  value: string
  label: string
  /** Display symbol shown in dotmatrix, e.g. "kg" or "°C". */
  symbol: string
  /** Quantity grouping, e.g. "Mass". */
  group?: string
  disabled?: boolean
}

export const DEFAULT_UNIT_OPTIONS: UnitOption[] = [
  { value: "mm", label: "Millimetre", symbol: "mm", group: "Length" },
  { value: "cm", label: "Centimetre", symbol: "cm", group: "Length" },
  { value: "m", label: "Metre", symbol: "m", group: "Length" },
  { value: "km", label: "Kilometre", symbol: "km", group: "Length" },
  { value: "in", label: "Inch", symbol: "in", group: "Length" },
  { value: "ft", label: "Foot", symbol: "ft", group: "Length" },
  { value: "yd", label: "Yard", symbol: "yd", group: "Length" },
  { value: "mi", label: "Mile", symbol: "mi", group: "Length" },
  { value: "mg", label: "Milligram", symbol: "mg", group: "Mass" },
  { value: "g", label: "Gram", symbol: "g", group: "Mass" },
  { value: "kg", label: "Kilogram", symbol: "kg", group: "Mass" },
  { value: "t", label: "Tonne", symbol: "t", group: "Mass" },
  { value: "oz", label: "Ounce", symbol: "oz", group: "Mass" },
  { value: "lb", label: "Pound", symbol: "lb", group: "Mass" },
  { value: "c", label: "Celsius", symbol: "°C", group: "Temperature" },
  { value: "f", label: "Fahrenheit", symbol: "°F", group: "Temperature" },
  { value: "k", label: "Kelvin", symbol: "K", group: "Temperature" },
  { value: "ml", label: "Millilitre", symbol: "ml", group: "Volume" },
  { value: "l", label: "Litre", symbol: "l", group: "Volume" },
  { value: "gal", label: "Gallon", symbol: "gal", group: "Volume" },
  { value: "s", label: "Second", symbol: "s", group: "Time" },
  { value: "min", label: "Minute", symbol: "min", group: "Time" },
  { value: "h", label: "Hour", symbol: "h", group: "Time" },
  { value: "d", label: "Day", symbol: "d", group: "Time" },
  { value: "b", label: "Byte", symbol: "B", group: "Data" },
  { value: "kb", label: "Kilobyte", symbol: "KB", group: "Data" },
  { value: "mb", label: "Megabyte", symbol: "MB", group: "Data" },
  { value: "gb", label: "Gigabyte", symbol: "GB", group: "Data" },
  { value: "tb", label: "Terabyte", symbol: "TB", group: "Data" },
]


export interface UnitSelectProps extends VariantProps<typeof unitSelectVariants> {
  options?: UnitOption[]
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (value: string | null) => void
  label?: string
  placeholder?: string
  disabled?: boolean
  /** Show the dotmatrix readout under the trigger. */
  showReadout?: boolean
  id?: string
  className?: string
  "aria-label"?: string
  name?: string
}

const selectItemClassName =
  "data-highlighted:bg-accent data-highlighted:text-foreground data-highlighted:translate-x-0.5 hover:bg-accent/80 hover:text-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none"

function UnitSelect({
  options = DEFAULT_UNIT_OPTIONS,
  value,
  defaultValue,
  onValueChange,
  label,
  placeholder = "Select a unit",
  disabled,
  showReadout = true,
  id,
  className,
  size,
  name,
  "aria-label": ariaLabel,
}: UnitSelectProps) {
  const reactId = React.useId().replace(/:/g, "")
  const triggerId = id ?? `unit-select-${reactId}`
  const [internal, setInternal] = React.useState<string | null>(defaultValue ?? null)
  const selected = value !== undefined ? value : internal
  const selectedOption = options.find((option) => option.value === selected)

  function handleValueChange(next: unknown) {
    const nextValue = next == null ? null : String(next)
    if (value === undefined) setInternal(nextValue)
    onValueChange?.(nextValue)
  }

  const groups = React.useMemo(() => {
    const ordered: Array<{ label: string; items: UnitOption[] }> = []
    const byLabel = new Map<string, { label: string; items: UnitOption[] }>()
    for (const option of options) {
      const groupLabel = option.group ?? "Units"
      let group = byLabel.get(groupLabel)
      if (!group) {
        group = { label: groupLabel, items: [] }
        byLabel.set(groupLabel, group)
        ordered.push(group)
      }
      group.items.push(option)
    }
    return ordered
  }, [options])

  return (
    <div
      data-slot="unit-select"
      data-value={selected ?? undefined}
      data-disabled={disabled || undefined}
      className={cn(unitSelectVariants({ size }), className)}
    >
      {label ? (
        <Label htmlFor={triggerId} className="font-normal normal-case tracking-normal">
          {label}
        </Label>
      ) : null}
      <Select value={selected} disabled={disabled} onValueChange={handleValueChange} name={name}>
        <SelectTrigger
          id={triggerId}
          size={size === "sm" ? "sm" : "default"}
          className="w-full min-w-0"
          aria-label={ariaLabel ?? label ?? "Unit@"}
        >
          <RulerIcon size={16} weight="light" aria-hidden="true" className="shrink-0 text-muted-foreground" />
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {groups.map((group) => (
            <SelectGroup key={group.label}>
              <SelectLabel>{group.label}</SelectLabel>
              {group.items.map((option) => (
                <SelectItem
                  key={option.value}
                  value={option.value}
                  disabled={option.disabled}
                  className={selectItemClassName}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="truncate">{option.label}</span>
                    <span className="font-dotmatrix text-xs text-muted-foreground">{option.symbol}</span>
                  </span>
                </SelectItem>
              ))}
            </SelectGroup>
          ))}
        </SelectContent>
      </Select>
      {showReadout && selectedOption ? (
        <p
          data-slot="unit-select-readout"
          data-value={selectedOption.value}
          aria-live="polite"
          className="font-dotmatrix text-xs text-muted-foreground"
        >
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden className="size-1.5 rounded-full bg-brand" />
            <span key={selectedOption.value} className="s02-pop-in inline-block" style={{ animationDuration: "200ms" }}>
              {selectedOption.symbol} / {(selectedOption.group ?? 'UNIT').toUpperCase()}
            </span>
          </span>
        </p>
      ) : null}
    </div>
  )
}

export { UnitSelect, unitSelectVariants }
