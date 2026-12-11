import * as React from "react"
import {
  CircleCheckIcon as CheckCircle,
  PercentIcon as Percent,
  WarningCircleIcon as WarningCircle,
} from "@kumi/icons"

import { InputGroup, InputGroupAddon, InputGroupInput } from "../input-group/input-group"
import { cn } from "@kumi/utils"

import { percentInputVariants, type PercentInputVariantProps } from "./percent-input.variants"
import type { PercentInputProps } from "./percent-input.types"

/** Parse free-form percent text ("42.5%", "42.5") into percentage points, or null. */
function parsePercentInput(raw: string): number | null {
  const cleaned = raw.replace(/[^0-9.-]/g, "")
  if (!cleaned || cleaned === "-" || cleaned === ".") return null
  const parsed = Number(cleaned)
  return Number.isFinite(parsed) ? parsed : null
}

/** Format percentage points with a trailing %, trimming insignificant zeros. */
function formatPercentValue(value: number, decimals = 2): string {
  const fixed = value.toFixed(decimals).replace(/\.?0+$/, "")
  return fixed + "%"
}

function validatePercentValue(
  numeric: number | null,
  raw: string,
  options?: { required?: boolean; min?: number; max?: number },
): string | null {
  if (numeric === null) {
    if (!raw.trim()) return options?.required ? "Enter a percentage." : null
    return "Enter a valid percentage."
  }
  const min = options?.min ?? 0
  const max = options?.max ?? 100
  if (numeric < min || numeric > max) {
    return "Enter a value between " + formatPercentValue(min) + " and " + formatPercentValue(max) + "."
  }
  return null
}

function toText(value: string | number | null | undefined, decimals: number): string {
  if (value === null || value === undefined) return ""
  return typeof value === "number" ? formatPercentValue(value, decimals) : value
}

function PercentInput({
  className,
  inputClassName,
  label,
  hint,
  error,
  size,
  value,
  defaultValue,
  decimals = 2,
  min = 0,
  max = 100,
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
}: PercentInputProps & PercentInputVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const id = idProp ?? generatedId
  const hintId = id + "-hint"
  const errorId = id + "-error"
  const [touched, setTouched] = React.useState(false)
  const [editing, setEditing] = React.useState(false)
  const [text, setText] = React.useState<string>(() => toText(defaultValue, decimals))

  const externalText = value !== undefined ? toText(value, decimals) : undefined
  const shownText = editing ? text : externalText ?? text
  const numeric = parsePercentInput(shownText)
  const validationError = validatePercentValue(numeric, shownText, { required, min, max })
  const shownError = error ?? (touched ? validationError : undefined)
  const isValid = numeric !== null && validationError === null
  const describedBy = shownError ? errorId : hint ? hintId : ariaDescribedBy

  React.useEffect(() => {
    if (!editing && externalText !== undefined) setText(externalText)
  }, [editing, externalText])

  function handleFocus(event: React.FocusEvent<HTMLInputElement>) {
    setEditing(true)
    const parsed = parsePercentInput(text)
    setText(parsed !== null ? String(parsed) : "")
    onFocus?.(event)
  }

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    setText(event.target.value)
    onChange?.(event)
  }

  function handleBlur(event: React.FocusEvent<HTMLInputElement>) {
    const parsed = parsePercentInput(text)
    setText(parsed !== null ? formatPercentValue(parsed, decimals) : "")
    setEditing(false)
    setTouched(true)
    onBlur?.(event)
    onValueChange?.(parsed)
  }

  return (
    <div
      data-slot="percent-input"
      data-valid={isValid || undefined}
      data-invalid={shownError ? true : undefined}
      className={cn(percentInputVariants({ size }), className)}
    >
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
          <Percent size={16} weight="light" aria-hidden />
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
      <div
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          shownError || hint ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          {shownError ? (
            <p id={errorId} role="alert" className="text-sm font-normal text-destructive">
              {shownError}
            </p>
          ) : hint ? (
            <p id={hintId} className="text-xs font-normal text-muted-foreground">
              {hint}
            </p>
          ) : (
            <span aria-hidden="true" className="block h-0" />
          )}
        </div>
      </div>
    </div>
  )
}

export { PercentInput }

