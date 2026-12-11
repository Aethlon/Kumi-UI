import * as React from "react"
import {
  XIcon,
  CheckIcon as Check,
  CopyIcon as Copy,
  EyeIcon as Eye,
  EyeSlashIcon as EyeSlash,
} from "@kumi/icons"

import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText } from "../input-group/input-group"
import { Label } from "../label/label"
import { cn } from "@kumi/utils"

function TextField({
  label,
  hint,
  error,
  prefix,
  suffix,
  clearable = true,
  copyable = false,
  password = false,
  maxLength,
  value,
  defaultValue = "",
  onValueChange,
  onChange,
  className,
  ...props
}: Omit<React.ComponentProps<typeof InputGroupInput>, "prefix"> & {
  label?: string
  hint?: string
  error?: string
  prefix?: React.ReactNode
  suffix?: React.ReactNode
  clearable?: boolean
  copyable?: boolean
  password?: boolean
  onValueChange?: (value: string) => void
}) {
  const id = React.useId()
  const [internal, setInternal] = React.useState(String(defaultValue))
  const [showSecret, setShowSecret] = React.useState(false)
  const [copied, setCopied] = React.useState(false)
  const copiedTimer = React.useRef<number | null>(null)
  const current = value !== undefined ? String(value) : internal
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  const nearLimit = maxLength !== undefined && current.length >= Math.ceil(maxLength * 0.9)

  React.useEffect(
    () => () => {
      if (copiedTimer.current !== null) window.clearTimeout(copiedTimer.current)
    },
    [],
  )

  function markCopied() {
    navigator.clipboard?.writeText(current).catch(() => {})
    setCopied(true)
    if (copiedTimer.current !== null) window.clearTimeout(copiedTimer.current)
    copiedTimer.current = window.setTimeout(() => setCopied(false), 1600)
  }

  function update(next: string) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  return (
    <div
      data-slot="text-field"
      data-state={error ? "error" : "idle"}
      data-copied={copied || undefined}
      data-near-limit={nearLimit || undefined}
      className={cn("grid w-full max-w-sm gap-1.5", className)}
    >
      {label ? (
        <div className="flex items-baseline justify-between gap-2">
          <Label htmlFor={id}>{label}</Label>
          {maxLength ? (
            <span
              data-slot="text-field-count"
              data-count={current.length}
              data-near-limit={nearLimit || undefined}
              className={cn(
                "font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                nearLimit && "text-rx-amber",
              )}
            >
              {current.length}/{maxLength}
            </span>
          ) : null}
        </div>
      ) : null}

      <InputGroup className="min-h-11 sm:min-h-9">
        {prefix ? (
          <InputGroupAddon align="inline-start">
            <InputGroupText className="font-dotmatrix text-xs">{prefix}</InputGroupText>
          </InputGroupAddon>
        ) : null}
        <InputGroupInput
          id={id}
          type={password && !showSecret ? "password" : "text"}
          value={current}
          maxLength={maxLength}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : hint ? hintId : undefined}
          onChange={(e) => {
            update(e.target.value)
            onChange?.(e)
          }}
          {...props}
        />
        <InputGroupAddon align="inline-end" className="gap-1">
          {suffix ? <InputGroupText className="font-dotmatrix text-xs">{suffix}</InputGroupText> : null}
          {clearable && current.length > 0 ? (
            <InputGroupButton
              size="icon-xs"
              aria-label="Clear field"
              className="s02-pop-in min-h-11 min-w-11 touch-manipulation transition-[transform,background-color,color] duration-[120ms] ease-[var(--ease-snappy)] motion-reduce:transition-none active:scale-[0.98] sm:min-h-9 sm:min-w-9"
              style={{ animationDuration: "200ms" }}
              onClick={() => update("")}
            >
              <XIcon />
            </InputGroupButton>
          ) : null}
          {password ? (
            <InputGroupButton
              size="icon-xs"
              aria-label={showSecret ? "Hide value" : "Show value"}
              aria-pressed={showSecret}
              data-revealed={showSecret || undefined}
              className="min-h-11 min-w-11 touch-manipulation transition-[transform,background-color,color] duration-[120ms] ease-[var(--ease-snappy)] motion-reduce:transition-none active:scale-[0.98] sm:min-h-9 sm:min-w-9"
              onClick={() => setShowSecret((s) => !s)}
            >
              {showSecret ? (
                <EyeSlash size={13} weight="light" />
              ) : (
                <Eye size={13} weight="light" />
              )}
            </InputGroupButton>
          ) : null}
          {copyable && current.length > 0 ? (
            <InputGroupButton
              size="icon-xs"
              aria-label="Copy value"
              data-copied={copied || undefined}
              className={cn(
                "s02-pop-in min-h-11 min-w-11 touch-manipulation transition-[transform,background-color,color] duration-[120ms] ease-[var(--ease-snappy)] motion-reduce:transition-none active:scale-[0.98] sm:min-h-9 sm:min-w-9",
                copied && "text-rx-emerald",
              )}
              style={{ animationDuration: "200ms" }}
              onClick={markCopied}
            >
              {copied ? <Check size={12} weight="light" /> : <Copy size={12} weight="light" />}
            </InputGroupButton>
          ) : null}
        </InputGroupAddon>
      </InputGroup>

      <span role="status" className="sr-only">
        {copied ? "Copied to clipboard" : ""}
      </span>
      <div
        data-slot="text-field-message"
        data-state={error ? "error" : hint ? "hint" : "hidden"}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
          error || hint ? "opacity-100" : "opacity-0",
        )}
        style={{ gridTemplateRows: error || hint ? "1fr" : "0fr" }}
      >
        <div className="min-h-0 overflow-hidden">
          {error ? (
            <p key="error" id={errorId} role="alert" className="s02-pop-in text-xs font-normal text-destructive" style={{ animationDuration: "200ms" }}>
              {error}
            </p>
          ) : hint ? (
            <p key="hint" id={hintId} className="s02-pop-in text-xs font-normal text-muted-foreground" style={{ animationDuration: "200ms" }}>
              {hint}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export { TextField }
