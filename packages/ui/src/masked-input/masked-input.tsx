import * as React from "react"

import { cn } from "@kumi/utils"

import { Input } from "../input/input"
import { Label } from "../label/label"
import { maskedInputControlVariants, maskedInputVariants, type MaskedInputVariantProps } from "./masked-input.variants"
import type { MaskedInputProps } from "./masked-input.types"

function isTokenChar(token: string | undefined): boolean {
  return token === "#" || token === "A" || token === "*"
}

function matchesToken(char: string, token: string): boolean {
  if (token === "#") return /\d/.test(char)
  if (token === "A") return /[A-Za-z]/.test(char)
  if (token === "*") return /[A-Za-z0-9]/.test(char)
  return false
}

/** Characters from `input` that satisfy the mask tokens, in order. */
function extractRaw(input: string, mask: string): string {
  const raw: string[] = []
  let tokenIndex = 0
  for (const char of input) {
    while (tokenIndex < mask.length && !isTokenChar(mask[tokenIndex])) tokenIndex += 1
    if (tokenIndex >= mask.length) break
    const token = mask[tokenIndex] ?? "#"
    if (matchesToken(char, token)) {
      raw.push(char)
      tokenIndex += 1
    }
  }
  return raw.join("")
}

/** Renders raw characters into the mask, inserting literals only before a filled slot. */
function applyMask(raw: string, mask: string): string {
  let result = ""
  let rawIndex = 0
  for (const token of mask) {
    if (isTokenChar(token)) {
      const char = raw[rawIndex]
      if (char === undefined) break
      result += char
      rawIndex += 1
    } else if (rawIndex < raw.length) {
      result += token
    }
  }
  return result
}

function MaskedInput({
  className,
  controlClassName,
  inputClassName,
  label,
  hint,
  error,
  mask,
  placeholderChar = "_",
  onValueChange,
  size = "default",
  id: idProp,
  value: valueProp,
  defaultValue,
  onChange,
  placeholder,
  required,
  onPaste,
  "aria-describedby": ariaDescribedByProp,
  "aria-invalid": ariaInvalidProp,
  ...props
}: MaskedInputProps & MaskedInputVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const id = idProp ?? generatedId
  const hintId = hint ? id + "-hint" : undefined
  const errorId = error ? id + "-error" : undefined
  const describedBy = [ariaDescribedByProp, error ? errorId : hintId].filter(Boolean).join(" ") || undefined

  const [internalValue, setInternalValue] = React.useState(() =>
    defaultValue === undefined ? "" : applyMask(extractRaw(String(defaultValue), mask), mask)
  )
  const value = valueProp === undefined ? internalValue : String(valueProp)
  const maskPlaceholder = mask
    .split("")
    .map((token) => (isTokenChar(token) ? placeholderChar : token))
    .join("")

  return (
    <div data-slot="masked-input" className={cn(maskedInputVariants({ size }), className)}>
      {label ? (
        <Label htmlFor={id}>
          {label}
          {required ? (
            <span aria-hidden className="text-rx-rose">*</span>
          ) : null}
        </Label>
      ) : null}
      <div
        className={cn(maskedInputControlVariants({ size }), error ? "border-destructive/60" : null, controlClassName)}
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("button")) return
          const input = event.currentTarget.querySelector("input")
          if (input && event.target !== input) input.focus()
        }}
      >
        <Input
          id={id}
          value={value}
          placeholder={placeholder ?? maskPlaceholder}
          required={required}
          aria-describedby={describedBy}
          aria-invalid={error ? true : ariaInvalidProp}
          className={cn(
            "min-h-0 min-w-0 flex-1 rounded-none bg-transparent px-3 font-dotmatrix shadow-none ring-0 hover:bg-transparent focus-visible:bg-transparent focus-visible:shadow-none focus-visible:ring-0 aria-invalid:ring-0 aria-invalid:focus-visible:shadow-none",
            inputClassName
          )}
          onChange={(event) => {
            const raw = extractRaw(event.target.value, mask)
            const formatted = applyMask(raw, mask)
            if (valueProp === undefined) setInternalValue(formatted)
            onValueChange?.(formatted, raw)
            onChange?.(event)
          }}
          onPaste={(event) => {
            const pasted = event.clipboardData?.getData("text") ?? ""
            if (pasted) {
              const raw = extractRaw(pasted, mask)
              const formatted = applyMask(raw, mask)
              if (valueProp === undefined) setInternalValue(formatted)
              onValueChange?.(formatted, raw)
            }
            onPaste?.(event)
          }}
          {...props}
        />
      </div>
      <div
        data-slot="masked-input-feedback"
        data-open={error || hint ? true : undefined}
        data-closed={!error && !hint ? true : undefined}
        aria-hidden={!error && !hint || undefined}
        inert={!error && !hint || undefined}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          error || hint ? "[grid-template-rows:1fr] opacity-100" : "[grid-template-rows:0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          {error ? (
            <p id={errorId} role="alert" className="flex items-center gap-1.5 text-xs font-normal text-destructive">
              <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-rx-rose" />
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

export { MaskedInput }
