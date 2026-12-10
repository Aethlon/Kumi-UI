import * as React from "react"
import { Phone, CheckCircle, WarningCircle } from "@phosphor-icons/react"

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
    <div data-slot="tel-input" className={cn(telInputVariants({ size }), className)}>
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
            <WarningCircle size={16} weight="light" aria-hidden />
          </InputGroupAddon>
        ) : isValid ? (
          <InputGroupAddon align="inline-end" className="text-rx-emerald">
            <span className="s02-pop-in flex">
              <CheckCircle size={16} weight="light" aria-hidden />
            </span>
          </InputGroupAddon>
        ) : null}
      </InputGroup>
      {shownError ? (
        <p id={errorId} role="alert" className="text-sm font-normal text-destructive">
          {shownError}
        </p>
      ) : hint ? (
        <p id={hintId} className="text-xs font-normal text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

export { TelInput }

