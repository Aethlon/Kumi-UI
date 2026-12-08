import * as React from "react"

import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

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

  return (
    <div data-slot="field" className={cn("grid gap-2", className)}>
      {label ? (
        <div className="flex items-baseline gap-2">
          <Label htmlFor={inputId}>{label}</Label>
          {required ? (
            <span aria-hidden className="text-sm text-rx-rose">*</span>
          ) : null}
          {optional ? (
            <span className="text-xs font-normal text-muted-foreground">Optional</span>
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
      {error ? (
        <p id={errorId} role="alert" className="text-sm font-normal text-destructive">
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="text-xs font-normal text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

export { Field }
