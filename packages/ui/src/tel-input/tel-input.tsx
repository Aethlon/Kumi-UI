import * as React from "react"
import {
  PhoneIcon as Phone,
  CircleCheckIcon as CheckCircle,
  WarningCircleIcon as WarningCircle,
} from "@kumi/icons"

import { InputGroup, InputGroupAddon, InputGroupInput } from "../input-group/input-group"
import { cn } from "@kumi/utils"

import { telInputVariants, type TelInputVariantProps } from "./tel-input.variants"
import type { TelInputProps } from "./tel-input.types"

function validateTelValue(value: string, options?: { required?: boolean; min?: string; max?: string }): string | null {
  if (!value.trim()) return options?.required ? "Enter your phone number." : null
  if (/[A-Za-z]/.test(value)) return "Phone numbers cannot contain letters."
  const digits = value.replace(/\D/g, "")
  if (digits.length < 7 || digits.length > 15) {
    return "Enter 7 to 15 digits, including the country code."
  }
  return null
}

function TelInput({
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
  autoComplete = "tel",
  min,
  max,
  placeholder = "+1 555 000 1234",
  id: idProp,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  ref,
  ...props
}: TelInputProps & TelInputVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const id = idProp ?? generatedId
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  const [touched, setTouched] = React.useState(false)
  const [internal, setInternal] = React.useState<string>(defaultValue != null ? String(defaultValue) : "")
  const current = value !== undefined ? String(value ?? "") : internal

  const validationError = validateTelValue(current, {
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
    <div data-slot="tel-input" data-state={shownError ? "error" : isValid ? "valid" : "idle"} className={cn(telInputVariants({ size }), className)}>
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
          <Phone size={16} weight="light" aria-hidden />
        </InputGroupAddon>
        <InputGroupInput
          ref={ref}
          id={id}
          type="tel"
          inputMode="tel"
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
            <span data-slot="tel-input-status" data-state="error" className="s02-pop-in flex" style={{ animationDuration: "200ms" }}>
              <WarningCircle size={16} weight="light" aria-hidden />
            </span>
          </InputGroupAddon>
        ) : isValid ? (
          <InputGroupAddon align="inline-end" className="text-rx-emerald">
            <span data-slot="tel-input-status" data-state="valid" className="s02-pop-in flex" style={{ animationDuration: "200ms" }}>
              <CheckCircle size={16} weight="light" aria-hidden />
            </span>
          </InputGroupAddon>
        ) : null}
      </InputGroup>
      <div
        data-slot="tel-input-message"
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

export { TelInput }

