"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { CircleCheckIcon as CheckCircleIcon } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Input } from "../input/input"
import { Label } from "../label/label"

const postcodeInputVariants = cva("grid w-full max-w-sm gap-1.5 font-normal", {
  variants: {
    size: {
      sm: "gap-1",
      default: "",
    },
  },
  defaultVariants: { size: "default" },
})

export type PostcodeInputVariantProps = VariantProps<typeof postcodeInputVariants>

export type PostcodeCountry = "US" | "UK" | "IN"

/** Canonical example per supported pattern, used as placeholder and hint. */
export const POSTCODE_EXAMPLES: Record<PostcodeCountry, string> = {
  US: "94105",
  UK: "SW1A 1AA",
  IN: "110001",
}

const POSTCODE_PATTERNS: Record<PostcodeCountry, RegExp> = {
  US: /^\d{5}(-\d{4})?$/,
  UK: /^[A-Za-z]{1,2}\d[A-Za-z\d]?\s*\d[A-Za-z]{2}$/,
  IN: /^\d{6}$/,
}

const POSTCODE_ERRORS: Record<PostcodeCountry, string> = {
  US: "Enter a 5-digit ZIP, optionally with +4 (e.g. 94105 or 94105-1234).",
  UK: "Enter a UK postcode (e.g. SW1A 1AA).",
  IN: "Enter a 6-digit PIN code (e.g. 110001).",
}

export function validatePostcode(value: string, country: PostcodeCountry): boolean {
  return POSTCODE_PATTERNS[country].test(value.trim())
}

/**
 * Formats a postcode for its pattern while typing:
 * US inserts the ZIP+4 hyphen, UK uppercases and spaces before the final 3
 * characters, IN keeps at most 6 digits.
 */
export function formatPostcode(value: string, country: PostcodeCountry): string {
  if (country === "UK") {
    const compact = value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 7)
    if (compact.length <= 3) return compact
    return `${compact.slice(0, -3)} ${compact.slice(-3)}`
  }
  const digits = value.replace(/\D/g, "")
  if (country === "IN") return digits.slice(0, 6)
  const head = digits.slice(0, 5)
  const tail = digits.slice(5, 9)
  return tail ? `${head}-${tail}` : head
}

export interface PostcodeInputProps extends VariantProps<typeof postcodeInputVariants> {
  label?: string
  country?: PostcodeCountry
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Fired with the formatted value and its validity on every edit and country change. */
  onValidityChange?: (value: string, valid: boolean) => void
  disabled?: boolean
  id?: string
  className?: string
}

const labelClassName = "font-normal normal-case tracking-normal"

function PostcodeInput({
  label = "Postcode",
  country = "US",
  value,
  defaultValue,
  onValueChange,
  onValidityChange,
  disabled,
  id,
  className,
  size,
}: PostcodeInputProps) {
  const reactId = React.useId().replace(/:/g, "")
  const inputId = id ?? `postcode-input-${reactId}`
  const errorId = `${inputId}-error`
  const [internal, setInternal] = React.useState(defaultValue ?? "")
  const [touched, setTouched] = React.useState(false)
  const current = value ?? internal
  const valid = validatePostcode(current, country)
  const showError = touched && current.trim() !== "" && !valid

  function emit(next: string, nextCountry: PostcodeCountry) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
    onValidityChange?.(next, validatePostcode(next, nextCountry))
  }

  function handleChange(next: string) {
    emit(formatPostcode(next, country), country)
  }

  return (
    <div
      data-slot="postcode-input"
      data-disabled={disabled || undefined}
      data-valid={valid || undefined}
      className={cn(postcodeInputVariants({ size }), className)}
    >
      <div className="flex items-center gap-2">
        <Label htmlFor={inputId} className={labelClassName}>
          {label}
        </Label>
        <Badge key={country} variant="outline" className="s02-pop-in font-dotmatrix" style={{ animationDuration: "200ms" }}>
          {country}
        </Badge>
        {valid ? (
          <span key={current} className="s02-pop-in flex" style={{ animationDuration: "200ms" }}>
            <CheckCircleIcon size={16} weight="light" aria-label="Valid postcode" className="text-rx-emerald" />
          </span>
        ) : null}
      </div>
      <Input
        id={inputId}
        className="min-h-11 sm:min-h-9"
        value={current}
        placeholder={POSTCODE_EXAMPLES[country]}
        disabled={disabled}
        autoComplete="postal-code"
        inputMode="text"
        aria-invalid={showError || undefined}
        aria-describedby={showError ? errorId : undefined}
        onChange={(event) => handleChange(event.target.value)}
        onBlur={() => setTouched(true)}
      />
      {valid ? (
        <p
          key={current}
          data-slot="postcode-input-readout"
          aria-live="polite"
          className="s02-pop-in w-fit font-dotmatrix text-xs text-muted-foreground"
          style={{ animationDuration: "200ms" }}
        >
          {country} · VALID · {current.toUpperCase()}
        </p>
      ) : showError ? (
        <p
          key="error"
          id={errorId}
          role="alert"
          className="s02-pop-in w-fit text-xs font-normal text-destructive"
          style={{ animationDuration: "200ms" }}
        >
          {POSTCODE_ERRORS[country]}
        </p>
      ) : null}
    </div>
  )
}

export { PostcodeInput, postcodeInputVariants }
