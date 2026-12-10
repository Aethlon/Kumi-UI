import * as React from "react"
import { CheckCircle, WarningCircle } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Textarea } from "../textarea/textarea"
import { jsonEditorVariants, type JsonEditorVariantProps } from "./json-editor.variants"
import type { JsonEditorProps } from "./json-editor.types"

/*
 * JsonEditor - a mono textarea with Format (pretty-print) and live
 * validation. The parse result drives a status badge and an error
 * readout; empty text counts as neutral, not invalid.
 */
function JsonEditor({
  label = "JSON",
  value,
  defaultValue = "",
  onValueChange,
  onValidate,
  placeholder = '{ "key": "value" }',
  rows = 8,
  disabled = false,
  variant,
  size,
  className,
  id,
  ...props
}: JsonEditorProps & JsonEditorVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const fieldId = id ?? `json-${generatedId}`
  const errorId = `${fieldId}-error`
  const [internal, setInternal] = React.useState(defaultValue)
  const current = value ?? internal

  const parsed = React.useMemo(() => {
    const trimmed = current.trim()
    if (trimmed === "") return { valid: false, error: null as string | null, empty: true }
    try {
      JSON.parse(trimmed)
      return { valid: true, error: null as string | null, empty: false }
    } catch (error) {
      return { valid: false, error: error instanceof Error ? error.message : "Invalid JSON", empty: false }
    }
  }, [current])

  const lines = current === "" ? 0 : current.split("\n").length

  function set(next: string) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  function handleValidate() {
    onValidate?.({ valid: parsed.valid, error: parsed.error })
  }

  function handleFormat() {
    if (parsed.empty || !parsed.valid) {
      handleValidate()
      return
    }
    const pretty = JSON.stringify(JSON.parse(current), null, 2)
    set(pretty)
    onValidate?.({ valid: true, error: null })
  }

  const invalid = !parsed.empty && !parsed.valid

  return (
    <div data-slot="json-editor" className={cn(jsonEditorVariants({ variant, size }), className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor={fieldId} className="text-xs font-normal text-muted-foreground">
          {label}
        </label>
        <div className="flex items-center gap-2">
          <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
            {lines} {lines === 1 ? "line" : "lines"} / {current.length} chars
          </span>
          {parsed.empty ? (
            <Badge variant="outline" className="font-dotmatrix">
              empty
            </Badge>
          ) : parsed.valid ? (
            <Badge variant="secondary" className="font-dotmatrix text-rx-emerald">
              <CheckCircle size={16} weight="light" aria-hidden />
              valid
            </Badge>
          ) : (
            <Badge variant="destructive" className="font-dotmatrix">
              <WarningCircle size={16} weight="light" aria-hidden />
              invalid
            </Badge>
          )}
        </div>
      </div>

      <Textarea
        id={fieldId}
        value={current}
        disabled={disabled}
        placeholder={placeholder}
        rows={rows}
        aria-invalid={invalid || undefined}
        aria-describedby={invalid ? errorId : undefined}
        className="font-dotmatrix"
        onChange={(event) => set(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Tab") {
            event.preventDefault()
            const target = event.currentTarget
            const start = target.selectionStart ?? current.length
            const end = target.selectionEnd ?? start
            const inserted = `${current.slice(0, start)}  ${current.slice(end)}`
            set(inserted)
            requestAnimationFrame(() => {
              try {
                target.setSelectionRange(start + 2, start + 2)
              } catch {
                /* Selection restore is an enhancement. */
              }
            })
          }
        }}
      />

      {invalid && parsed.error ? (
        <p id={errorId} role="alert" className="font-dotmatrix text-xs font-normal text-destructive">
          {parsed.error}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" variant="secondary" size="sm" disabled={disabled || parsed.empty} onClick={handleFormat}>
          Format JSON
        </Button>
        <Button type="button" variant="ghost" size="sm" disabled={disabled || parsed.empty} onClick={handleValidate}>
          Validate
        </Button>
        {parsed.valid && !parsed.empty ? <span className="text-xs font-normal text-rx-emerald">Parses cleanly</span> : null}
      </div>
    </div>
  )
}

export { JsonEditor }
