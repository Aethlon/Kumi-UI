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

  const filled = tokens.length > 0

  return (
    <div
      data-slot="variable-input"
      data-state={filled ? "filled" : "empty"}
      data-token-count={tokens.length}
      className={cn(variableInputVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={`${groupId}-field`} className="text-xs font-normal text-muted-foreground">
          {label}
        </label>
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          <span
            key={tokens.length}
            className="inline-block tabular-nums s02-pop-in"
            style={{ animationDuration: "var(--duration-micro)" }}
          >
            {tokens.length} {tokens.length === 1 ? "variable" : "variables"}
          </span>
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
              className="max-sm:min-h-11 font-dotmatrix"
            >
              {`{{${variable.label ?? variable.name}}}`}
            </Button>
          ))}
        </div>
      ) : null}

      <div
        data-slot="variable-input-tokens"
        data-state={filled ? "filled" : "empty"}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          filled ? "[grid-template-rows:1fr] opacity-100" : "[grid-template-rows:0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <ul className="flex flex-wrap gap-1.5 pt-0.5" aria-label="Inserted variables">
            {tokens.map((name) => (
              <li key={name} className="max-w-full min-w-0 s02-pop-in">
                <Badge
                  variant="secondary"
                  className="h-6 max-sm:h-11 max-w-full gap-1 overflow-visible font-dotmatrix text-brand"
                >
                  <span className="truncate">{`{{${name}}}`}</span>
                  <button
                    type="button"
                    aria-label={`Remove variable ${name}`}
                    disabled={disabled}
                    onClick={() => removeToken(name)}
                    className="inline-flex size-5 shrink-0 items-center justify-center rounded-sm outline-none transition-[color,background-color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 active:scale-90 disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none max-sm:size-11 max-sm:-my-2 max-sm:-mr-1.5"
                  >
                    <X size={12} weight="light" aria-hidden />
                  </button>
                </Badge>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        aria-hidden={filled || undefined}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          filled ? "[grid-template-rows:0fr] opacity-0" : "[grid-template-rows:1fr] opacity-100",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <p className="text-xs font-normal text-muted-foreground">
            No variables inserted yet. Type <span className="font-dotmatrix">{"{{name}}"}</span> or pick one above.
          </p>
        </div>
      </div>
    </div>
  )
}

export { VariableInput }
