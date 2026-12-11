import * as React from "react"
import {
  ClockIcon as Clock,
  CircleCheckIcon as CheckCircle,
  WarningCircleIcon as WarningCircle,
} from "@kumi/icons"

import { InputGroup, InputGroupAddon, InputGroupInput } from "../input-group/input-group"
import { cn } from "@kumi/utils"

import { timeFieldVariants, type TimeFieldVariantProps } from "./time-field.variants"
import type { TimeFieldProps } from "./time-field.types"

function validateTimeValue(value: string, options?: { required?: boolean; min?: string; max?: string }): string | null {
  if (!value) return options?.required ? "Choose a time." : null
  if (!/^\d{2}:\d{2}(:\d{2})?$/.test(value)) return "Enter a time as HH:MM."
  const parts = value.split(":").map(Number)
  if (parts[0] > 23 || parts[1] > 59 || (parts[2] ?? 0) > 59) return "Enter a valid time of day."
  if (options?.min && value < options.min) return "Choose a time on or after " + options.min + "."
  if (options?.max && value > options.max) return "Choose a time on or before " + options.max + "."
  return null
}

function TimeField({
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
}: TimeFieldProps & TimeFieldVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const id = idProp ?? generatedId
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  const [touched, setTouched] = React.useState(false)
  const [internal, setInternal] = React.useState<string>(defaultValue != null ? String(defaultValue) : "")
  const current = value !== undefined ? String(value ?? "") : internal

  const validationError = validateTimeValue(current, {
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
    <div data-slot="time-field" data-state={shownError ? "error" : isValid ? "valid" : "idle"} className={cn(timeFieldVariants({ size }), className)}>
      {label ? (
        <label htmlFor={id} className="text-sm font-normal text-foreground">
          {label}
          {required ? (
            <span aria-hidden className="text-rx-rose"> *</span>
          ) : null}
        </label>
      ) : null}
      <InputGroup>
        <InputGroupAddon align="inline-start">
          <Clock size={16} weight="light" aria-hidden />
        </InputGroupAddon>
        <InputGroupInput
          ref={ref}
          id={id}
          type="time"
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
            <span data-slot="time-field-status" data-state="error" className="s02-pop-in flex" style={{ animationDuration: "200ms" }}>
              <WarningCircle size={16} weight="light" aria-hidden />
            </span>
          </InputGroupAddon>
        ) : isValid ? (
          <InputGroupAddon align="inline-end" className="text-rx-emerald">
            <span data-slot="time-field-status" data-state="valid" className="s02-pop-in flex" style={{ animationDuration: "200ms" }}>
              <CheckCircle size={16} weight="light" aria-hidden />
            </span>
          </InputGroupAddon>
        ) : null}
      </InputGroup>
      <div
        data-slot="time-field-message"
        data-state={shownError ? "error" : hint ? "hint" : "hidden"}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
          shownError || hint ? "opacity-100" : "opacity-0",
        )}
        style={{ gridTemplateRows: shownError || hint ? "1fr" : "0fr" }}
      >
        <div className="min-h-0 overflow-hidden">
          {shownError ? (
            <p key="error" id={errorId} role="alert" className="s02-pop-in text-sm font-normal text-destructive" style={{ animationDuration: "200ms" }}>
              {shownError}
            </p>
          ) : hint ? (
            <p key="hint" id={hintId} className="s02-pop-in text-xs font-normal text-muted-foreground" style={{ animationDuration: "200ms" }}>
              {hint}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export { TimeField }

