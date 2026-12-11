import * as React from "react"
import {
  LinkSimpleIcon as LinkSimple,
  CircleCheckIcon as CheckCircle,
  WarningCircleIcon as WarningCircle,
} from "@kumi/icons"

import { InputGroup, InputGroupAddon, InputGroupInput } from "../input-group/input-group"
import { cn } from "@kumi/utils"

import { urlInputVariants, type UrlInputVariantProps } from "./url-input.variants"
import type { UrlInputProps } from "./url-input.types"

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

function validateUrlValue(value: string, options?: { required?: boolean; min?: string; max?: string }): string | null {
  const trimmed = value.trim()
  if (!trimmed) return options?.required ? "Enter a URL." : null
  try {
    const url = new URL(trimmed)
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return "Use an http:// or https:// URL."
    }
    if (!url.hostname.includes(".")) return "Include a domain, like example.com."
    return null
  } catch {
    return "Enter a full URL starting with https://, like https://example.com."
  }
}

function UrlInput({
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
  autoComplete = "url",
  min,
  max,
  placeholder = "https://example.com",
  id: idProp,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  ref,
  ...props
}: UrlInputProps & UrlInputVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const id = idProp ?? generatedId
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  const [touched, setTouched] = React.useState(false)
  const [internal, setInternal] = React.useState<string>(defaultValue != null ? String(defaultValue) : "")
  const current = value !== undefined ? String(value ?? "") : internal

  const validationError = validateUrlValue(current, {
    required,
    min: typeof min === "string" ? min : undefined,
    max: typeof max === "string" ? max : undefined,
  })
  const shownError: string | undefined = error ?? (touched ? validationError ?? undefined : undefined)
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

  // One error shake (≤4px, ~200ms) when the field enters its error state.
  // Never loops; skipped under reduced motion (rose tone + message carry it).
  const [shakeX, setShakeX] = React.useState(0)
  const [shaking, setShaking] = React.useState(false)
  const prevError = React.useRef<string | undefined>(undefined)
  React.useEffect(() => {
    const enteredError = shownError !== undefined && prevError.current === undefined
    prevError.current = shownError
    if (!enteredError || prefersReducedMotion()) return
    setShaking(true)
    const timers: number[] = []
    const steps: Array<[number, number]> = [
      [-4, 0],
      [3, 50],
      [-2, 100],
      [1, 150],
      [0, 200],
    ]
    for (const [offset, at] of steps) {
      timers.push(
        window.setTimeout(() => {
          setShakeX(offset)
          if (offset === 0) setShaking(false)
        }, at),
      )
    }
    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [shownError])

  const messageVisible = shownError !== undefined || hint !== undefined

  return (
    <div
      data-slot="url-input"
      data-shaking={shaking || undefined}
      data-valid={isValid || undefined}
      style={{ transform: shakeX !== 0 ? `translateX(${shakeX}px)` : undefined }}
      className={cn(
        urlInputVariants({ size }),
        "transition-transform duration-50 ease-linear motion-reduce:transition-none",
        className,
      )}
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
          <LinkSimple size={16} weight="light" aria-hidden />
        </InputGroupAddon>
        <InputGroupInput
          ref={ref}
          id={id}
          type="url"
          inputMode="url"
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
            <span key={shownError} className="s02-pop-in flex motion-reduce:animate-none">
              <WarningCircle size={16} weight="light" aria-hidden />
            </span>
          </InputGroupAddon>
        ) : isValid ? (
          <InputGroupAddon align="inline-end" className="text-rx-emerald">
            <span key="valid" className="s02-pop-in flex motion-reduce:animate-none">
              <CheckCircle size={16} weight="light" aria-hidden />
            </span>
          </InputGroupAddon>
        ) : null}
      </InputGroup>
      <div
        data-slot="url-input-message"
        data-open={messageVisible || undefined}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          messageVisible ? "[grid-template-rows:1fr] opacity-100" : "[grid-template-rows:0fr] opacity-0",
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
            <p aria-hidden className="text-xs font-normal">
              &nbsp;
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export { UrlInput }

