import * as React from "react"
import {
  CircleCheckIcon as CheckCircle,
  CurrencyDollarIcon as CurrencyDollar,
  WarningCircleIcon as WarningCircle,
} from "@kumi/icons"

import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "../input-group/input-group"
import { cn } from "@kumi/utils"

import { currencyInputVariants, type CurrencyInputVariantProps } from "./currency-input.variants"
import type { CurrencyInputProps } from "./currency-input.types"

/** Parse free-form currency text ("$1,234.50", "1234.5") into a number, or null. */
function parseCurrencyInput(raw: string): number | null {
  const cleaned = raw.replace(/[^0-9.-]/g, "")
  if (!cleaned || cleaned === "-" || cleaned === ".") return null
  const parsed = Number(cleaned)
  return Number.isFinite(parsed) ? parsed : null
}

/** Format a number as currency with Intl.NumberFormat (falls back to String). */
function formatCurrencyValue(value: number, currency: string, locale: string): string {
  try {
    return new Intl.NumberFormat(locale, { style: "currency", currency }).format(value)
  } catch {
    return String(value)
  }
}

/** The currency symbol for a code/locale pair, e.g. "$" for USD/en-US. */
function currencySymbol(currency: string, locale: string): string {
  try {
    const parts = new Intl.NumberFormat(locale, { style: "currency", currency }).formatToParts(0)
    return parts.find((part) => part.type === "currency")?.value ?? currency
  } catch {
    return currency
  }
}

function validateCurrencyValue(
  numeric: number | null,
  raw: string,
  options?: { required?: boolean; min?: number; max?: number; currency?: string; locale?: string },
): string | null {
  const currency = options?.currency ?? "USD"
  const locale = options?.locale ?? "en-US"
  if (numeric === null) {
    if (!raw.trim()) return options?.required ? "Enter an amount." : null
    return "Enter a valid amount."
  }
  if (options?.min !== undefined && numeric < options.min) {
    return "Minimum is " + formatCurrencyValue(options.min, currency, locale) + "."
  }
  if (options?.max !== undefined && numeric > options.max) {
    return "Maximum is " + formatCurrencyValue(options.max, currency, locale) + "."
  }
  return null
}

function toText(value: string | number | null | undefined, currency: string, locale: string): string {
  if (value === null || value === undefined) return ""
  return typeof value === "number" ? formatCurrencyValue(value, currency, locale) : value
}

function CurrencyInput({
  className,
  inputClassName,
  label,
  hint,
  error,
  size,
  value,
  defaultValue,
  currency = "USD",
  locale = "en-US",
  min,
  max,
  onChange,
  onBlur,
  onFocus,
  onValueChange,
  required,
  placeholder,
  id: idProp,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  ref,
  ...props
}: CurrencyInputProps & CurrencyInputVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const id = idProp ?? generatedId
  const hintId = id + "-hint"
  const errorId = id + "-error"
  const [touched, setTouched] = React.useState(false)
  const [editing, setEditing] = React.useState(false)
  const [text, setText] = React.useState<string>(() => toText(defaultValue, currency, locale))

  const externalText = value !== undefined ? toText(value, currency, locale) : undefined
  const shownText = editing ? text : externalText ?? text
  const numeric = parseCurrencyInput(shownText)
  const validationError = validateCurrencyValue(numeric, shownText, { required, min, max, currency, locale })
  const shownError = error ?? (touched ? validationError : undefined)
  const isValid = numeric !== null && validationError === null
  const describedBy = shownError ? errorId : hint ? hintId : ariaDescribedBy

  React.useEffect(() => {
    if (!editing && externalText !== undefined) setText(externalText)
  }, [editing, externalText])

  function handleFocus(event: React.FocusEvent<HTMLInputElement>) {
    setEditing(true)
    const parsed = parseCurrencyInput(text)
    setText(parsed !== null ? String(parsed) : "")
    onFocus?.(event)
  }

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    setText(event.target.value)
    onChange?.(event)
  }

  function handleBlur(event: React.FocusEvent<HTMLInputElement>) {
    const parsed = parseCurrencyInput(text)
    setText(parsed !== null ? formatCurrencyValue(parsed, currency, locale) : "")
    setEditing(false)
    setTouched(true)
    onBlur?.(event)
    onValueChange?.(parsed)
  }

  return (
    <div data-slot="currency-input" className={cn(currencyInputVariants({ size }), className)}>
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
          <CurrencyDollar size={16} weight="light" aria-hidden />
        </InputGroupAddon>
        <InputGroupInput
          ref={ref}
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          spellCheck={false}
          value={shownText}
          required={required}
          aria-describedby={describedBy}
          aria-invalid={shownError ? true : ariaInvalid}
          placeholder={placeholder}
          onFocus={handleFocus}
          onChange={handleChange}
          onBlur={handleBlur}
          className={cn("text-right font-dotmatrix", inputClassName)}
          {...props}
        />
        <InputGroupAddon align="inline-end">
          <InputGroupText className="font-dotmatrix text-xs">{currencySymbol(currency, locale)}</InputGroupText>
        </InputGroupAddon>
        {shownError ? (
          <InputGroupAddon align="inline-end" className="text-destructive">
            <WarningCircle size={16} weight="light" aria-hidden />
          </InputGroupAddon>
        ) : isValid ? (
          <InputGroupAddon align="inline-end" className="text-rx-emerald">
            <span className="s02-pop-in flex">
              <CheckCircle size={16} weight="light" aria-hidden />
            </span>
            <span className="sr-only">Valid amount</span>
          </InputGroupAddon>
        ) : null}
      </InputGroup>
      <div
        data-slot="currency-input-message"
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

export { CurrencyInput }

