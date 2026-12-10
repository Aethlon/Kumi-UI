import * as React from "react"
import { X } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Textarea } from "../textarea/textarea"
import { variableInputVariants, type VariableInputVariantProps } from "./variable-input.variants"
import type { VariableInputProps } from "./variable-input.types"

/*
 * VariableInput — a text field that understands `{{token}}` variables.
 * Tokens found in the text are listed as removable chips below the field,
 * and known variables can be inserted with one click at the caret.
 */
const TOKEN_PATTERN = /\{\{\s*([A-Za-z0-9_.-]+)\s*\}\}/g

function parseTokens(value: string): string[] {
  const seen = new Set<string>()
  for (const match of value.matchAll(TOKEN_PATTERN)) {
    if (match[1]) seen.add(match[1])
  }
  return [...seen]
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

function VariableInput({
  label = "Message",
  value,
  defaultValue = "",
  onValueChange,
  onTokenInsert,
  variables = [],
  placeholder = "Type your message, inserting variables like {{name}}…",
  disabled = false,
  variant,
  size,
  className,
  id,
  ...props
}: VariableInputProps & VariableInputVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const groupId = id ?? `variable-input-${generatedId}`
  const [internal, setInternal] = React.useState(defaultValue)
  const current = value ?? internal
  const textareaRef = React.useRef<HTMLTextAreaElement | null>(null)
  const tokens = parseTokens(current)

  function commit(next: string) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  function insertToken(name: string) {
    const token = `{{${name}}}`
    const field = textareaRef.current
    let next: string
    if (field && typeof field.selectionStart === "number") {
      const start = field.selectionStart
      const end = field.selectionEnd ?? start
      next = current.slice(0, start) + token + current.slice(end)
    } else {
      next = current && !/\s$/.test(current) ? `${current} ${token}` : `${current}${token}`
    }
    commit(next)
    onTokenInsert?.(name)
    field?.focus()
  }

  function removeToken(name: string) {
    const pattern = new RegExp(`\\{\\{\\s*${escapeRegExp(name)}\\s*\\}\\}`, "g")
    commit(current.replace(pattern, "").replace(/[ \t]{2,}/g, " ").trim())
  }

  return (
    <div data-slot="variable-input" className={cn(variableInputVariants({ variant, size }), className)} {...props}>
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={`${groupId}-field`} className="text-xs font-normal text-muted-foreground">
          {label}
        </label>
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          {tokens.length} {tokens.length === 1 ? "variable" : "variables"}
        </span>
      </div>

      <Textarea
        ref={textareaRef}
        id={`${groupId}-field`}
        aria-label={label}
        value={current}
        disabled={disabled}
        placeholder={placeholder}
        rows={3}
        onChange={(event) => commit(event.target.value)}
      />

      {variables.length > 0 ? (
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Insert a variable">
          {variables.map((variable) => (
            <Button
              key={variable.name}
              type="button"
              variant="outline"
              size="xs"
              disabled={disabled}
              aria-label={`Insert variable ${variable.name}`}
              title={variable.description}
              onClick={() => insertToken(variable.name)}
              className="font-dotmatrix"
            >
              {`{{${variable.label ?? variable.name}}}`}
            </Button>
          ))}
        </div>
      ) : null}

      {tokens.length > 0 ? (
        <ul className="flex flex-wrap gap-1.5" aria-label="Inserted variables">
          {tokens.map((name) => (
            <li key={name}>
              <Badge variant="secondary" className="h-6 gap-1 font-dotmatrix text-brand">
                {`{{${name}}}`}
                <button
                  type="button"
                  aria-label={`Remove variable ${name}`}
                  disabled={disabled}
                  onClick={() => removeToken(name)}
                  className="inline-flex items-center justify-center rounded-sm outline-none transition-colors duration-150 ease-[var(--ease-snappy)] focus-visible:ring-2 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none"
                >
                  <X size={12} weight="light" aria-hidden />
                </button>
              </Badge>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-xs font-normal text-muted-foreground">
          No variables inserted yet. Type <span className="font-dotmatrix">{"{{name}}"}</span> or pick one above.
        </p>
      )}
    </div>
  )
}

export { VariableInput }
