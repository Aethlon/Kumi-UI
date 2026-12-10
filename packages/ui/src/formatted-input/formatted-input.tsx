import * as React from "react"

import { cn } from "@kumi/utils"

import { Input } from "../input/input"
import { Label } from "../label/label"
import { formattedInputControlVariants, formattedInputVariants, type FormattedInputVariantProps } from "./formatted-input.variants"
import type { FormattedInputProps } from "./formatted-input.types"

function FormattedInput({
  className,
  controlClassName,
  inputClassName,
  label,
  hint,
  error,
  format,
  parse = (formatted) => formatted,
  onValueChange,
  suffix,
  size = "default",
  id: idProp,
  value: valueProp,
  defaultValue,
  onChange,
  required,
  onBlur,
  "aria-describedby": ariaDescribedByProp,
  "aria-invalid": ariaInvalidProp,
  ...props
}: FormattedInputProps & FormattedInputVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const id = idProp ?? generatedId
  const hintId = hint ? id + "-hint" : undefined
  const errorId = error ? id + "-error" : undefined
  const describedBy = [ariaDescribedByProp, error ? errorId : hintId].filter(Boolean).join(" ") || undefined

  const [internalValue, setInternalValue] = React.useState(() =>
    defaultValue === undefined ? "" : format(String(defaultValue))
  )
  const value = valueProp === undefined ? internalValue : String(valueProp)

  return (
    <div data-slot="formatted-input" className={cn(formattedInputVariants({ size }), className)}>
      {label ? (
        <Label htmlFor={id}>
          {label}
          {required ? (
            <span aria-hidden className="text-rx-rose">*</span>
          ) : null}
        </Label>
      ) : null}
      <div
        className={cn(formattedInputControlVariants({ size }), error ? "border-destructive/60" : null, controlClassName)}
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("button")) return
          const input = event.currentTarget.querySelector("input")
          if (input && event.target !== input) input.focus()
        }}
      >
        <Input
          id={id}
          value={value}
          required={required}
          aria-describedby={describedBy}
          aria-invalid={error ? true : ariaInvalidProp}
          className={cn(
            "min-h-0 min-w-0 flex-1 rounded-none bg-transparent px-3 font-dotmatrix shadow-none ring-0 hover:bg-transparent focus-visible:bg-transparent focus-visible:shadow-none focus-visible:ring-0 aria-invalid:ring-0 aria-invalid:focus-visible:shadow-none",
            inputClassName
          )}
          onChange={(event) => {
            const formatted = format(event.target.value)
            if (valueProp === undefined) setInternalValue(formatted)
            onValueChange?.(formatted, parse(formatted))
            onChange?.(event)
          }}
          onBlur={(event) => {
            const formatted = format(event.target.value)
            if (valueProp === undefined) setInternalValue(formatted)
            onBlur?.(event)
          }}
          {...props}
        />
        {suffix ? (
          <span data-slot="formatted-input-suffix" className="flex shrink-0 items-center pr-3 font-dotmatrix text-xs text-muted-foreground select-none">
            {suffix}
          </span>
        ) : null}
      </div>
      {error ? (
        <p id={errorId} role="alert" className="text-xs font-normal text-destructive">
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

export { FormattedInput }
