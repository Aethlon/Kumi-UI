import * as React from "react"

import { cn } from "@kumi/utils"

import { Input } from "../input/input"
import { Label } from "../label/label"
import { inputSuffixControlVariants, inputSuffixVariants, type InputSuffixVariantProps } from "./input-suffix.variants"
import type { InputSuffixProps } from "./input-suffix.types"

function InputSuffix({
  className,
  controlClassName,
  inputClassName,
  suffix,
  suffixClassName,
  label,
  hint,
  error,
  size = "default",
  id: idProp,
  required,
  "aria-describedby": ariaDescribedByProp,
  "aria-invalid": ariaInvalidProp,
  ...props
}: InputSuffixProps & InputSuffixVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const id = idProp ?? generatedId
  const hintId = hint ? id + "-hint" : undefined
  const errorId = error ? id + "-error" : undefined
  const describedBy = [ariaDescribedByProp, error ? errorId : hintId].filter(Boolean).join(" ") || undefined
  const isTextSuffix = typeof suffix === "string" || typeof suffix === "number"

  return (
    <div data-slot="input-suffix" className={cn(inputSuffixVariants({ size }), className)}>
      {label ? (
        <Label htmlFor={id}>
          {label}
          {required ? (
            <span aria-hidden className="text-rx-rose">*</span>
          ) : null}
        </Label>
      ) : null}
      <div
        className={cn(inputSuffixControlVariants({ size }), error ? "border-destructive/60" : null, controlClassName)}
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("button")) return
          const input = event.currentTarget.querySelector("input")
          if (input && event.target !== input) input.focus()
        }}
      >
        <Input
          id={id}
          required={required}
          aria-describedby={describedBy}
          aria-invalid={error ? true : ariaInvalidProp}
          className={cn(
            "min-h-0 min-w-0 flex-1 rounded-none bg-transparent px-3 shadow-none ring-0 hover:bg-transparent focus-visible:bg-transparent focus-visible:shadow-none focus-visible:ring-0 aria-invalid:ring-0 aria-invalid:focus-visible:shadow-none",
            inputClassName
          )}
          {...props}
        />
        {suffix ? (
          isTextSuffix ? (
            <span
              data-slot="input-suffix-text"
              className={cn("shrink-0 pr-3 font-dotmatrix text-xs text-muted-foreground select-none", suffixClassName)}
            >
              {suffix}
            </span>
          ) : (
            <span data-slot="input-suffix-adornment" className={cn("flex shrink-0 items-center pr-1.5", suffixClassName)}>
              {suffix}
            </span>
          )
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

export { InputSuffix }
