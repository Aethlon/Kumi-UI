import * as React from "react"

import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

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

  return (
    <div data-slot="form-field" className={cn("grid gap-2", className)}>
      {label ? (
        <div className="flex items-center gap-2">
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
        <div className="flex items-start gap-3">
          <div className="min-w-0 flex-1">
            {error ? (
              <p
                id={errorId}
                role="alert"
                className="text-sm font-normal text-destructive"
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
              className={cn(
                "shrink-0 font-dotmatrix text-xs tabular-nums",
                count !== undefined && maxLength !== undefined && count > maxLength
                  ? "text-destructive"
                  : "text-muted-foreground",
              )}
            >
              {count ?? 0}/{maxLength}
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}

export { FormField }
export type { FormFieldProps }
