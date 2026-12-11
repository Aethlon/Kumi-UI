import * as React from "react"
import {
  EnvelopeIcon as Envelope,
  CircleCheckIcon as CheckCircle,
  WarningCircleIcon as WarningCircle,
} from "@kumi/icons"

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

  const state = shownError ? "invalid" : isValid ? "valid" : "idle"

  return (
    <div data-slot="email-input" data-state={state} className={cn(emailInputVariants({ size }), className)}>
      {label ? (
        <label htmlFor={id} className="flex w-fit flex-wrap items-baseline gap-x-1.5 text-sm font-normal text-foreground">
          <span>{label}</span>
          {required ? (
            <span data-slot="email-input-required" className="text-rx-rose">
              <span aria-hidden="true">*</span>
              <span className="sr-only">(required)</span>
            </span>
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
          className={cn("min-h-11 transition-[background-color,border-color,color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none focus-visible:ring-3 focus-visible:ring-ring/50", inputClassName)}
          {...props}
        />
        {shownError ? (
          <InputGroupAddon align="inline-end" className="text-rx-rose">
            <span data-slot="email-input-status-icon" className="s02-pop-in flex">
              <WarningCircle size={16} weight="light" aria-hidden />
            </span>
          </InputGroupAddon>
        ) : isValid ? (
          <InputGroupAddon align="inline-end" className="text-rx-emerald">
            <span data-slot="email-input-status-icon" className="s02-pop-in flex">
              <CheckCircle size={16} weight="light" aria-hidden />
            </span>
          </InputGroupAddon>
        ) : null}
      </InputGroup>
      <div
        data-slot="email-input-message"
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-250 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          shownError || hint ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          {shownError ? (
            <p id={errorId} role="alert" className="s02-pop-in text-sm font-normal text-destructive">
              {shownError}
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

export { EmailInput }

