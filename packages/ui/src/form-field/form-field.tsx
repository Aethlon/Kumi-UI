import * as React from "react"

import { Label } from "../label/label"
import { cn } from "@kumi/utils"

/*
 * FormField — Field internals (id / aria-describedby / aria-invalid wiring,
 * composed from ./label the same way ./field does) plus an Optional tag,
 * invalid state and a mono character counter. Registered as `form-field`,
 * distinct from the existing `field`.
 */
interface FormFieldProps {
  className?: string
  label?: string
  htmlFor?: string
  id?: string
  /** Current control value; drives the counter when `maxLength` is set. */
  value?: string | number
  maxLength?: number
  hint?: string
  error?: string
  required?: boolean
  optional?: boolean
  /** Force the counter on/off. Defaults to on when `maxLength` is set. */
  showCounter?: boolean
  children: React.ReactNode
}

function FormField({
  className,
  label,
  htmlFor,
  id,
  value,
  maxLength,
  hint,
  error,
  required = false,
  optional = false,
  showCounter,
  children,
}: FormFieldProps) {
  const generatedId = React.useId()
  const inputId = htmlFor ?? id ?? generatedId
  const hintId = `${inputId}-hint`
  const errorId = `${inputId}-error`

  // Counter length: explicit `value` wins; otherwise fall back to the
  // value/defaultValue declared on the child control.
  let count: number | undefined
  if (value !== undefined) {
    count = String(value).length
  } else {
    React.Children.forEach(children, (child) => {
      if (!React.isValidElement(child) || count !== undefined) return
      const props = child.props as Record<string, unknown>
      const candidate = props.value ?? props.defaultValue
      if (typeof candidate === "string" || typeof candidate === "number") {
        count = String(candidate).length
      }
    })
  }

  const counterVisible = (showCounter ?? maxLength !== undefined) && maxLength !== undefined

  const state = error ? "error" : hint ? "hint" : "default"
  const overLimit = count !== undefined && maxLength !== undefined && count > maxLength

  return (
    <div
      data-slot="form-field"
      data-state={state}
      data-required={required || undefined}
      className={cn("grid min-w-0 gap-2", className)}
    >
      {label ? (
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
          <Label htmlFor={inputId}>{label}</Label>
          {required ? (
            <span aria-hidden className="text-sm text-rx-rose">
              *
            </span>
          ) : null}
          {required ? <span className="sr-only">(required)</span> : null}
          {optional && !required ? (
            <span className="inline-flex items-center rounded-full bg-muted px-2 py-0.5 text-xs font-normal text-muted-foreground">
              Optional
            </span>
          ) : null}
        </div>
      ) : null}
      {React.Children.map(children, (child) => {
        if (!React.isValidElement(child)) return child
        const props = child.props as Record<string, unknown>
        return React.cloneElement(
          child as React.ReactElement<Record<string, unknown>>,
          {
            id: props.id ?? inputId,
            "aria-describedby": error
              ? errorId
              : hint
                ? hintId
                : props["aria-describedby"],
            "aria-invalid": error ? true : props["aria-invalid"],
            maxLength: props.maxLength ?? maxLength,
          } as Record<string, unknown>,
        )
      })}
      {error || hint || counterVisible ? (
        <div
          data-slot="form-field-message"
          className={cn(
            "grid transition-[grid-template-rows,opacity] duration-250 ease-[var(--ease-smooth)] motion-reduce:transition-none",
            error || hint || counterVisible ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
          )}
        >
          <div className="flex min-h-0 items-start gap-3 overflow-hidden">
            <div className="min-w-0 flex-1">
              {error ? (
                <p
                  id={errorId}
                  role="alert"
                  className="s02-pop-in text-sm font-normal text-destructive"
                >
                  {error}
                </p>
              ) : hint ? (
                <p
                  id={hintId}
                  className="text-xs font-normal text-muted-foreground"
                >
                  {hint}
                </p>
              ) : null}
            </div>
            {counterVisible ? (
              <span
                key={`${count ?? 0}/${maxLength}`}
                data-over-limit={overLimit || undefined}
                className={cn(
                  "s02-pop-in inline-block shrink-0 font-dotmatrix text-xs tabular-nums transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                  overLimit ? "text-rx-rose" : "text-muted-foreground",
                )}
              >
                {count ?? 0}/{maxLength}
              </span>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  )
}

export { FormField }
export type { FormFieldProps }
