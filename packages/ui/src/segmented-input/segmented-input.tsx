import * as React from "react"

import { cn } from "@kumi/utils"

import { Input } from "../input/input"
import { Label } from "../label/label"
import { segmentedInputBoxVariants, segmentedInputVariants, type SegmentedInputVariantProps } from "./segmented-input.variants"
import type { SegmentedInputProps } from "./segmented-input.types"

function SegmentedInput({
  className,
  inputClassName,
  label,
  hint,
  error,
  name,
  value: valueProp,
  defaultValue = "",
  onChange,
  onComplete,
  length = 6,
  groupSize,
  separator = "-",
  pattern = "alphanumeric",
  placeholder,
  disabled = false,
  readOnly = false,
  autoFocus = false,
  required,
  size = "default",
  id: idProp,
  "aria-label": ariaLabel,
  "aria-describedby": ariaDescribedByProp,
  ...props
}: SegmentedInputProps & SegmentedInputVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const id = idProp ?? generatedId
  const labelId = id + "-label"
  const hintId = hint ? id + "-hint" : undefined
  const errorId = error ? id + "-error" : undefined
  const describedBy = [ariaDescribedByProp, error ? errorId : hintId].filter(Boolean).join(" ") || undefined
  const safeLength = Math.max(1, Math.floor(length) || 1)

  const isAllowed = React.useCallback(
    (char: string) =>
      pattern === "numeric" ? /\d/.test(char) : pattern === "alpha" ? /[A-Za-z]/.test(char) : /[A-Za-z0-9]/.test(char),
    [pattern]
  )
  const filterChars = React.useCallback((raw: string) => [...raw].filter(isAllowed).slice(0, safeLength), [isAllowed, safeLength])

  const [internalValue, setInternalValue] = React.useState(() => filterChars(String(defaultValue)).join(""))
  const joined = filterChars(valueProp === undefined ? internalValue : String(valueProp)).join("")
  const chars = Array.from({ length: safeLength }, (_, index) => joined[index] ?? "")
  const refs = React.useRef<Array<HTMLInputElement | null>>([])

  React.useEffect(() => {
    if (autoFocus) refs.current[0]?.focus()
  }, [autoFocus])

  const focusBox = (index: number) => {
    const target = Math.min(Math.max(index, 0), safeLength - 1)
    refs.current[target]?.focus()
    refs.current[target]?.select()
  }

  const commit = (nextChars: string[]) => {
    const next = nextChars.join("")
    if (valueProp === undefined) setInternalValue(next)
    onChange?.(next)
    if (nextChars.length === safeLength && nextChars.every(Boolean)) onComplete?.(next)
  }

  const distribute = (start: number, text: string) => {
    const valid = [...text].filter(isAllowed)
    if (valid.length === 0) return
    const next = [...chars]
    valid.slice(0, safeLength - start).forEach((char, offset) => {
      next[start + offset] = char
    })
    commit(next)
    focusBox(start + valid.length)
  }

  const handleChange = (index: number) => (event: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled || readOnly) return
    const raw = event.target.value
    if (raw.length > 1) {
      distribute(index, raw)
      return
    }
    const next = [...chars]
    next[index] = raw && isAllowed(raw) ? raw : ""
    commit(next)
    if (next[index]) focusBox(index + 1)
  }

  const handleKeyDown = (index: number) => (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault()
      focusBox(index - 1)
    } else if (event.key === "ArrowRight") {
      event.preventDefault()
      focusBox(index + 1)
    } else if (event.key === "Home") {
      event.preventDefault()
      focusBox(0)
    } else if (event.key === "End") {
      event.preventDefault()
      focusBox(safeLength - 1)
    } else if (event.key === "Backspace") {
      event.preventDefault()
      if (chars[index]) {
        const next = [...chars]
        next[index] = ""
        commit(next)
      } else if (index > 0) {
        const next = [...chars]
        next[index - 1] = ""
        commit(next)
        focusBox(index - 1)
      }
    } else if (event.key === "Delete") {
      event.preventDefault()
      const next = [...chars]
      next[index] = ""
      commit(next)
    }
  }

  const handlePaste = (index: number) => (event: React.ClipboardEvent<HTMLInputElement>) => {
    const text = event.clipboardData?.getData("text") ?? ""
    if (!text) return
    event.preventDefault()
    distribute(index, text)
  }

  const groupLabel = label ?? ariaLabel ?? "Code"

  const isComplete = joined.length === safeLength && chars.every(Boolean)

  return (
    <div data-slot="segmented-input" data-complete={isComplete || undefined} data-invalid={error ? true : undefined} className={cn(segmentedInputVariants({ size }), className)} {...props}>
      {label ? (
        <Label id={labelId} htmlFor={id + "-1"}>
          {label}
          {required ? (
            <span aria-hidden className="text-rx-rose">*</span>
          ) : null}
        </Label>
      ) : null}
      <div
        role="group"
        aria-label={label ? undefined : groupLabel}
        aria-labelledby={label ? labelId : undefined}
        aria-describedby={describedBy}
        data-complete={isComplete || undefined}
        className="flex flex-wrap items-center gap-2"
      >
        {chars.map((char, index) => (
          <React.Fragment key={index}>
            <Input
              ref={(element) => {
                refs.current[index] = element
              }}
              id={id + "-" + (index + 1)}
              data-slot="segmented-input-box"
              value={char}
              inputMode={pattern === "numeric" ? "numeric" : "text"}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              placeholder={placeholder}
              disabled={disabled}
              readOnly={readOnly}
              required={required}
              aria-label={groupLabel + " character " + (index + 1) + " of " + safeLength}
              aria-invalid={error ? true : undefined}
              data-filled={char ? true : undefined}
              className={cn(segmentedInputBoxVariants({ size }), inputClassName)}
              onChange={handleChange(index)}
              onKeyDown={handleKeyDown(index)}
              onPaste={handlePaste(index)}
            />
            {groupSize && separator && (index + 1) % groupSize === 0 && index < safeLength - 1 ? (
              <span aria-hidden className="font-dotmatrix text-sm text-muted-foreground select-none">
                {separator}
              </span>
            ) : null}
          </React.Fragment>
        ))}
        {name ? <input type="hidden" name={name} value={joined} readOnly /> : null}
      </div>
      <div
        data-slot="segmented-input-message"
        data-open={error || hint ? true : undefined}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          error || hint ? "[grid-template-rows:1fr] opacity-100" : "[grid-template-rows:0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          {error ? (
            <p id={errorId} role="alert" className="text-xs font-normal text-destructive">
              {error}
            </p>
          ) : hint ? (
            <p id={hintId} className="text-xs font-normal text-muted-foreground">
              {hint}
            </p>
          ) : (
            <span aria-hidden className="block text-xs">&nbsp;</span>
          )}
        </div>
      </div>
    </div>
  )
}

export { SegmentedInput }
