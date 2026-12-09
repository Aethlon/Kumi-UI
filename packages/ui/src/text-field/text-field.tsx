import * as React from "react"
import { Check, Copy, Eye, EyeSlash } from "@phosphor-icons/react"
import { XIcon } from "@kumi/icons"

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
  const current = value !== undefined ? String(value) : internal

  function update(next: string) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  return (
    <div data-slot="text-field" className={cn("grid w-full max-w-sm gap-1.5", className)}>
      {label ? (
        <div className="flex items-baseline justify-between gap-2">
          <Label htmlFor={id}>{label}</Label>
          {maxLength ? (
            <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
              {current.length}/{maxLength}
            </span>
          ) : null}
        </div>
      ) : null}

      <InputGroup>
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
          onChange={(e) => {
            update(e.target.value)
            onChange?.(e)
          }}
          {...props}
        />
        <InputGroupAddon align="inline-end" className="gap-1">
          {suffix ? <InputGroupText className="font-dotmatrix text-xs">{suffix}</InputGroupText> : null}
          {clearable && current.length > 0 ? (
            <InputGroupButton size="icon-xs" aria-label="Clear field" onClick={() => update("")}>
              <XIcon />
            </InputGroupButton>
          ) : null}
          {password ? (
            <InputGroupButton
              size="icon-xs"
              aria-label={showSecret ? "Hide value" : "Show value"}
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
              onClick={() => {
                navigator.clipboard?.writeText(current).catch(() => {})
                setCopied(true)
                window.setTimeout(() => setCopied(false), 1200)
              }}
            >
              {copied ? <Check size={12} weight="light" /> : <Copy size={12} weight="light" />}
            </InputGroupButton>
          ) : null}
        </InputGroupAddon>
      </InputGroup>

      {error ? (
        <p className="text-xs text-foreground">{error}</p>
      ) : hint ? (
        <p className="text-xs text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  )
}

export { TextField }
