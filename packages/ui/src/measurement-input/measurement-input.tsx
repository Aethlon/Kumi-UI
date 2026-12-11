import * as React from "react"

import { cn } from "@kumi/utils"

import { Input } from "../input/input"
import { Label } from "../label/label"
import {
  measurementInputControlVariants,
  measurementInputVariants,
  type MeasurementInputVariantProps,
} from "./measurement-input.variants"
import type { MeasurementInputProps } from "./measurement-input.types"

const defaultUnits = ["mm", "cm", "m", "in", "ft"] as const

function MeasurementInput({
  className,
  controlClassName,
  inputClassName,
  selectClassName,
  label,
  hint,
  error,
  units = defaultUnits,
  unit: unitProp,
  defaultUnit,
  onUnitChange,
  onValueChange,
  unitLabel,
  size = "default",
  id: idProp,
  value: valueProp,
  defaultValue,
  onChange,
  inputMode = "decimal",
  required,
  disabled,
  "aria-describedby": ariaDescribedByProp,
  "aria-invalid": ariaInvalidProp,
  ...props
}: MeasurementInputProps & MeasurementInputVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const id = idProp ?? generatedId
  const unitId = id + "-unit"
  const hintId = hint ? id + "-hint" : undefined
  const errorId = error ? id + "-error" : undefined
  const describedBy = [ariaDescribedByProp, error ? errorId : hintId].filter(Boolean).join(" ") || undefined

  const [internalValue, setInternalValue] = React.useState(() => String(defaultValue ?? ""))
  const [internalUnit, setInternalUnit] = React.useState(() => defaultUnit ?? units[0] ?? "mm")
  const value = valueProp === undefined ? internalValue : String(valueProp)
  const unit = unitProp ?? internalUnit

  const emitValue = (nextValue: string, nextUnit: string) => {
    onValueChange?.(nextValue, nextUnit)
  }

  return (
    <div data-slot="measurement-input" className={cn(measurementInputVariants({ size }), className)}>
      {label ? (
        <Label htmlFor={id}>
          {label}
          {required ? (
            <span aria-hidden className="text-rx-rose">*</span>
          ) : null}
        </Label>
      ) : null}
      <div
        className={cn(measurementInputControlVariants({ size }), error ? "border-destructive/60" : null, controlClassName)}
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("button, select")) return
          const input = event.currentTarget.querySelector("input")
          if (input && event.target !== input) input.focus()
        }}
      >
        <Input
          id={id}
          type="text"
          inputMode={inputMode}
          value={value}
          disabled={disabled}
          required={required}
          aria-describedby={describedBy}
          aria-invalid={error ? true : ariaInvalidProp}
          className={cn(
            "min-h-0 min-w-0 flex-1 rounded-none bg-transparent px-3 font-dotmatrix shadow-none ring-0 hover:bg-transparent focus-visible:bg-transparent focus-visible:shadow-none focus-visible:ring-0 aria-invalid:ring-0 aria-invalid:focus-visible:shadow-none",
            inputClassName
          )}
          onChange={(event) => {
            if (valueProp === undefined) setInternalValue(event.target.value)
            emitValue(event.target.value, unit)
            onChange?.(event)
          }}
          {...props}
        />
        <label className="sr-only" htmlFor={unitId}>
          {unitLabel ?? (label ? label + " unit" : "Unit")}
        </label>
        <select
          id={unitId}
          aria-label={unitLabel ?? (label ? label + " unit" : "Unit")}
          value={unit}
          disabled={disabled}
          className={cn(
            "pointer-coarse:min-h-11 h-auto w-auto shrink-0 cursor-pointer self-stretch rounded-r-lg border-l border-border/35 bg-transparent pr-2 pl-3 font-dotmatrix text-xs text-foreground outline-none transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-accent/60 focus-visible:bg-accent/60 focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-accent disabled:cursor-not-allowed disabled:opacity-50 [&>option]:bg-popover [&>option]:text-foreground",
            selectClassName
          )}
          onChange={(event) => {
            const nextUnit = event.target.value
            if (unitProp === undefined) setInternalUnit(nextUnit)
            onUnitChange?.(nextUnit)
            emitValue(value, nextUnit)
          }}
        >
          {units.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
      <div
        data-slot="measurement-input-feedback"
        data-open={error || hint ? true : undefined}
        data-closed={!error && !hint ? true : undefined}
        aria-hidden={!error && !hint || undefined}
        inert={!error && !hint || undefined}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          error || hint ? "[grid-template-rows:1fr] opacity-100" : "[grid-template-rows:0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          {error ? (
            <p id={errorId} role="alert" className="flex items-center gap-1.5 text-xs font-normal text-destructive">
              <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-rx-rose" />
              {error}
            </p>
          ) : hint ? (
            <p id={hintId} className="text-xs font-normal text-muted-foreground">
              {hint}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export { MeasurementInput }
