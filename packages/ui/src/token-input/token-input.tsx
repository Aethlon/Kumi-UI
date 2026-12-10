import * as React from "react"

import { Chip } from "../chip/chip"
import { cn } from "@kumi/utils"

import { tokenInputVariants, type TokenInputVariantProps } from "./token-input.variants"
import type { TokenInputProps } from "./token-input.types"

/*
 * TokenInput — chip field: type and press Enter/comma (or blur) to mint a
 * token, backspace on an empty draft pops the last one, each chip removes
 * itself. Duplicates are dropped.
 */
function TokenInput({
  label = "Tokens",
  tokens,
  defaultTokens = [],
  onTokensChange,
  placeholder = "Type and press Enter…",
  disabled = false,
  maxTokens,
  variant,
  size,
  className,
  id,
  ...props
}: TokenInputProps & TokenInputVariantProps) {
  const generatedId = React.useId()
  const fieldId = id ?? generatedId
  const [internal, setInternal] = React.useState<string[]>(defaultTokens)
  const [draft, setDraft] = React.useState("")
  const inputRef = React.useRef<HTMLInputElement>(null)
  const current = tokens ?? internal

  function apply(next: string[]) {
    const deduped = Array.from(new Set(next))
    const capped = maxTokens === undefined ? deduped : deduped.slice(0, maxTokens)
    if (tokens === undefined) setInternal(capped)
    onTokensChange?.(capped)
  }

  function commit(raw: string) {
    const parts = raw.split(",").map((t) => t.trim()).filter(Boolean)
    if (parts.length > 0) apply([...current, ...parts])
    setDraft("")
  }

  return (
    <div data-slot="token-input" className={cn(tokenInputVariants({ variant, size }), className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor={fieldId} className="text-xs font-normal text-muted-foreground">
          {label}
        </label>
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          {current.length}{maxTokens === undefined ? "" : `/${maxTokens}`} tokens
        </span>
      </div>
      <div
        onClick={() => inputRef.current?.focus()}
        className={cn(
          "flex min-h-9 w-full flex-wrap items-center gap-1.5 rounded-lg bg-muted/40 px-2 py-1.5 transition-[background-color,box-shadow] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-muted/60 focus-within:bg-muted/70 focus-within:ring-3 focus-within:ring-ring/50",
          disabled && "pointer-events-none opacity-50",
        )}
      >
        {current.map((token) => (
          <Chip key={token} variant="secondary" onRemove={() => apply(current.filter((t) => t !== token))} removeLabel={`Remove ${token}`}>
            <span className="font-dotmatrix">{token}</span>
          </Chip>
        ))}
        <input
          ref={inputRef}
          id={fieldId}
          value={draft}
          disabled={disabled}
          onChange={(event) => setDraft(event.target.value)}
          onBlur={() => commit(draft)}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === ",") {
              event.preventDefault()
              commit(draft)
            } else if (event.key === "Backspace" && draft === "" && current.length > 0) {
              apply(current.slice(0, -1))
            }
          }}
          placeholder={current.length === 0 ? placeholder : ""}
          aria-label={label}
          className="h-6 min-w-24 flex-1 bg-transparent text-sm font-normal text-foreground outline-none placeholder:text-muted-foreground/60"
        />
      </div>
    </div>
  )
}

export { TokenInput }
