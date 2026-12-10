import * as React from "react"
import { Envelope, CheckCircle, WarningCircle } from "@phosphor-icons/react"

import { InputGroup, InputGroupAddon, InputGroupInput } from "../input-group/input-group"
import { cn } from "@kumi/utils"

import { emailInputVariants, type EmailInputVariantProps } from "./email-input.variants"
import type { EmailInputProps } from "./email-input.types"

function validateEmailValue(value: string, options?: { required?: boolean; min?: string; max?: string }): string | null {
  const trimmed = value.trim()
  if (!trimmed) return options?.required ? "Enter your email address." : null
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return "Enter a valid email address, like name@example.com."
  }
  return null
}

function EmailInput({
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
  autoComplete = "email",
  min,
  max,
  placeholder = "name@example.com",
  id: idProp,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  ref,
  ...props
}: EmailInputProps & EmailInputVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const id = idProp ?? generatedId
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  const [touched, setTouched] = React.useState(false)
  const [internal, setInternal] = React.useState<string>(defaultValue != null ? String(defaultValue) : "")
  const current = value !== undefined ? String(value ?? "") : internal

  const validationError = validateEmailValue(current, {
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
    <div data-slot="email-input" className={cn(emailInputVariants({ size }), className)}>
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
          <Envelope size={16} weight="light" aria-hidden />
        </InputGroupAddon>
        <InputGroupInput
          ref={ref}
          id={id}
          type="email"
          inputMode="email"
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

export { EmailInput }

