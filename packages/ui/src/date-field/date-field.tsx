import * as React from "react"
import {
  CalendarBlankIcon as CalendarBlank,
  CircleCheckIcon as CheckCircle,
  WarningCircleIcon as WarningCircle,
} from "@kumi/icons"

import { InputGroup, InputGroupAddon, InputGroupInput } from "../input-group/input-group"
import { cn } from "@kumi/utils"

import { dateFieldVariants, type DateFieldVariantProps } from "./date-field.variants"
import type { DateFieldProps } from "./date-field.types"

function validateDateValue(value: string, options?: { required?: boolean; min?: string; max?: string }): string | null {
  if (!value) return options?.required ? "Choose a date." : null
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return "Enter a date as YYYY-MM-DD."
  const parsed = new Date(value + "T00:00:00")
  if (Number.isNaN(parsed.getTime())) return "Enter a valid date."
  if (options?.min && value < options.min) return "Choose a date on or after " + options.min + "."
  if (options?.max && value > options.max) return "Choose a date on or before " + options.max + "."
  return null
}

function DateField({
  className,
  inputClassName,
  label,
  hint,
  error,
  size,
  value,
  defaultValue,
  onChange,
  onBlur,
  onValueChange,
  required,
  autoComplete,
  min,
  max,
  placeholder,
  id: idProp,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  ref,
  ...props
}: DateFieldProps & DateFieldVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const id = idProp ?? generatedId
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  const [touched, setTouched] = React.useState(false)
  const [internal, setInternal] = React.useState<string>(defaultValue != null ? String(defaultValue) : "")
  const current = value !== undefined ? String(value ?? "") : internal

  const validationError = validateDateValue(current, {
    required,
    min: typeof min === "string" ? min : undefined,
    max: typeof max === "string" ? max : undefined,
  })
  const shownError = error ?? (touched ? validationError : undefined)
  const isValid = current.length > 0 && validationError === null
  const describedBy = shownError ? errorId : hint ? hintId : ariaDescribedBy

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    if (value === undefined) setInternal(event.target.value)
    onChange?.(event)
    onValueChange?.(event.target.value)
  }

  function handleBlur(event: React.FocusEvent<HTMLInputElement>) {
    setTouched(true)
    onBlur?.(event)
  }

  return (
    <div data-slot="date-field" className={cn(dateFieldVariants({ size }), className)}>
      {label ? (
        <label htmlFor={id} className="text-sm font-normal text-foreground">
          {label}
          {required ? (
            <span aria-hidden className="text-rx-rose"> *</span>
          ) : null}
        </label>
      ) : null}
      <InputGroup className="min-h-11 sm:min-h-9">
        <InputGroupAddon align="inline-start">
          <CalendarBlank size={16} weight="light" aria-hidden />
        </InputGroupAddon>
        <InputGroupInput
          ref={ref}
          id={id}
          type="date"
          autoComplete={autoComplete}
          value={current}
          required={required}
          min={min}
          max={max}
          aria-describedby={describedBy}
          aria-invalid={shownError ? true : ariaInvalid}
          placeholder={placeholder}
          onChange={handleChange}
          onBlur={handleBlur}
          className={inputClassName}
          {...props}
        />
        {shownError ? (
          <InputGroupAddon align="inline-end" className="text-destructive">
            <WarningCircle size={16} weight="light" aria-hidden />
          </InputGroupAddon>
        ) : isValid ? (
          <InputGroupAddon align="inline-end" className="text-rx-emerald">
            <span className="s02-pop-in flex">
              <CheckCircle size={16} weight="light" aria-hidden />
            </span>
            <span className="sr-only">Valid date</span>
          </InputGroupAddon>
        ) : null}
      </InputGroup>
      <div
        data-slot="date-field-message"
        data-open={shownError || hint ? true : undefined}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          shownError || hint ? "[grid-template-rows:1fr] opacity-100" : "[grid-template-rows:0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          {shownError ? (
            <p id={errorId} role="alert" className="flex items-center gap-1.5 text-sm font-normal text-destructive">
              <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-rx-rose" />
              {shownError}
            </p>
          ) : hint ? (
            <p id={hintId} className="text-xs font-normal text-muted-foreground">
              {hint}
            </p>
          ) : (
            <span aria-hidden className="block text-xs">&nbsp;</span>
          )}
        </div>
      </div>
    </div>
  )
}

export { DateField }

