import * as React from "react"

import { Label } from "../label/label"
import { cn } from "@kumi/utils"

function Field({
  className,
  label,
  htmlFor,
  hint,
  error,
  required = false,
  optional = false,
  children,
}: {
  className?: string
  label?: string
  htmlFor?: string
  hint?: string
  error?: string
  required?: boolean
  optional?: boolean
  children: React.ReactNode
}) {
  const generatedId = React.useId()
  const inputId = htmlFor ?? generatedId
  const hintId = `${inputId}-hint`
  const errorId = `${inputId}-error`

  const state = error ? "error" : hint ? "hint" : "default"

  return (
    <div
      data-slot="field"
      data-state={state}
      data-required={required || undefined}
      className={cn("grid min-w-0 gap-2", className)}
    >
      {label ? (
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <Label htmlFor={inputId}>{label}</Label>
          {required ? (
            <span className="text-sm text-rx-rose">
              <span aria-hidden="true">*</span>
              <span className="sr-only">(required)</span>
            </span>
          ) : null}
          {optional ? (
            <span className="s02-pop-in text-xs font-normal text-muted-foreground">Optional</span>
          ) : null}
        </div>
      ) : null}
      {React.Children.map(children, (child) => {
        if (!React.isValidElement(child)) return child
        const props = child.props as Record<string, unknown>
        return React.cloneElement(child as React.ReactElement<Record<string, unknown>>, {
          id: props.id ?? inputId,
          "aria-describedby": error ? errorId : hint ? hintId : props["aria-describedby"],
          "aria-invalid": error ? true : props["aria-invalid"],
        } as Record<string, unknown>)
      })}
      <div
        data-slot="field-message"
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-250 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          error || hint ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          {error ? (
            <p id={errorId} role="alert" className="s02-pop-in text-sm font-normal text-destructive">
              {error}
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

export { Field }
