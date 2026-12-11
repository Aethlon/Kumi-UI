import * as React from "react"
import {
  CheckIcon as Check,
  CodeIcon,
  CopyIcon as Copy,
  WarningCircleIcon as WarningCircle,
} from "@kumi/icons"

import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "../input-group/input-group"
import { cn } from "@kumi/utils"

import { codeInputVariants, type CodeInputVariantProps } from "./code-input.variants"
import type { CodeInputProps } from "./code-input.types"

function validateCodeValue(
  value: string,
  options?: { required?: boolean; pattern?: string; patternError?: string },
): string | null {
  if (!value) return options?.required ? "Enter a code." : null
  if (options?.pattern) {
    try {
      if (!new RegExp(options.pattern).test(value)) {
        return options.patternError ?? "Code does not match the expected format."
      }
    } catch {
      return null
    }
  }
  return null
}

function CodeInput({
  className,
  inputClassName,
  label,
  hint,
  error,
  size,
  value,
  defaultValue,
  copyable = true,
  pattern,
  patternError,
  onChange,
  onBlur,
  onValueChange,
  onCopy,
  required,
  placeholder,
  id: idProp,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  ref,
  ...props
}: CodeInputProps & CodeInputVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const id = idProp ?? generatedId
  const hintId = id + "-hint"
  const errorId = id + "-error"
  const [touched, setTouched] = React.useState(false)
  const [copied, setCopied] = React.useState(false)
  const [internal, setInternal] = React.useState<string>(defaultValue != null ? String(defaultValue) : "")
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const current = value !== undefined ? String(value ?? "") : internal

  React.useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const validationError = validateCodeValue(current, { required, pattern, patternError })
  const shownError = error ?? (touched ? validationError : undefined)
  const describedBy = shownError ? errorId : hint ? hintId : ariaDescribedBy

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    if (value === undefined) setInternal(event.target.value)
    setCopied(false)
    onChange?.(event)
    onValueChange?.(event.target.value)
  }

  function handleBlur(event: React.FocusEvent<HTMLInputElement>) {
    setTouched(true)
    onBlur?.(event)
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(current)
      setCopied(true)
      onCopy?.()
      if (timerRef.current) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      /* Clipboard unavailable (permissions/insecure context) — value stays selectable. */
    }
  }

  return (
    <div data-slot="code-input" className={cn(codeInputVariants({ size }), className)}>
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
          <CodeIcon size={16} weight="light" aria-hidden />
        </InputGroupAddon>
        <InputGroupInput
          ref={ref}
          id={id}
          type="text"
          autoComplete="off"
          spellCheck={false}
          value={current}
          required={required}
          aria-describedby={describedBy}
          aria-invalid={shownError ? true : ariaInvalid}
          placeholder={placeholder}
          onChange={handleChange}
          onBlur={handleBlur}
          className={cn("font-dotmatrix", inputClassName)}
          {...props}
        />
        {shownError ? (
          <InputGroupAddon align="inline-end" className="text-destructive">
            <WarningCircle size={16} weight="light" aria-hidden />
          </InputGroupAddon>
        ) : null}
        {copyable ? (
          <InputGroupAddon align="inline-end">
            <InputGroupButton
              size="icon-xs"
              onClick={handleCopy}
              disabled={current.length === 0}
              aria-label={copied ? "Copied" : "Copy code"}
              className={cn(
                "touch-manipulation transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none active:scale-[0.98] max-sm:min-h-11 max-sm:min-w-11",
                copied && "text-rx-emerald",
              )}
            >
              {copied ? (
                <span className="s02-pop-in flex">
                  <Check size={16} weight="light" aria-hidden />
                </span>
              ) : (
                <Copy size={16} weight="light" aria-hidden />
              )}
            </InputGroupButton>
          </InputGroupAddon>
        ) : null}
      </InputGroup>
      {shownError ? (
        <p key={shownError} id={errorId} role="alert" className="s02-pop-in flex items-center gap-1.5 text-sm font-normal text-destructive motion-reduce:animate-none">
          <span aria-hidden className="inline-block size-1.5 shrink-0 rounded-full bg-destructive" />
          {shownError}
        </p>
      ) : hint ? (
        <p id={hintId} className="text-xs font-normal text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

export { CodeInput }

