import * as React from "react"

import { Chip } from "../chip/chip"
import { cn } from "@kumi/utils"

import { tokenInputVariants, type TokenInputVariantProps } from "./token-input.variants"
import type { TokenInputProps } from "./token-input.types"

/*
 * TokenInput — chip field: type and press Enter/comma (or blur) to mint a
 * token, backspace on an empty draft pops the last one, each chip removes
 * itself. Duplicates are dropped.
 *
 * Micro-interactions: committing only duplicates (or hitting the cap)
 * shakes the surface once (<=200ms, WAAPI, skipped under reduced motion,
 * `data-shaking` still toggles); minting a chip pops it in; the count
 * readout pops over 250ms when the count changes and turns amber at the
 * cap, with the count itself printed.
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
  const [shaking, setShaking] = React.useState(false)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const rootRef = React.useRef<HTMLDivElement>(null)
  const shakeTimer = React.useRef<number | null>(null)
  const current = tokens ?? internal
  const atMax = maxTokens !== undefined && current.length >= maxTokens

  React.useEffect(
    () => () => {
      if (shakeTimer.current !== null) window.clearTimeout(shakeTimer.current)
    },
    [],
  )

  function triggerShake() {
    setShaking(true)
    if (shakeTimer.current !== null) window.clearTimeout(shakeTimer.current)
    shakeTimer.current = window.setTimeout(() => setShaking(false), 200)
    const el = rootRef.current
    if (
      el &&
      typeof el.animate === "function" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      try {
        el.animate(
          [
            { transform: "translateX(0)" },
            { transform: "translateX(-3px)" },
            { transform: "translateX(3px)" },
            { transform: "translateX(-2px)" },
            { transform: "translateX(0)" },
          ],
          { duration: 200, iterations: 1 },
        )
      } catch {
        // Element.animate unavailable (some test envs); state still set.
      }
    }
  }

  function apply(next: string[]) {
    const deduped = Array.from(new Set(next))
    const capped = maxTokens === undefined ? deduped : deduped.slice(0, maxTokens)
    if (tokens === undefined) setInternal(capped)
    onTokensChange?.(capped)
  }

  function commit(raw: string) {
    const parts = raw.split(",").map((t) => t.trim()).filter(Boolean)
    if (parts.length > 0) {
      const merged = Array.from(new Set([...current, ...parts]))
      const capped = maxTokens === undefined ? merged : merged.slice(0, maxTokens)
      if (capped.length === current.length) triggerShake()
      apply([...current, ...parts])
    }
    setDraft("")
  }

  return (
    <div
      ref={rootRef}
      data-slot="token-input"
      data-shaking={shaking || undefined}
      data-at-max={atMax || undefined}
      className={cn(tokenInputVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor={fieldId} className="text-xs font-normal text-muted-foreground">
          {label}
        </label>
        <span
          aria-live="polite"
          data-slot="token-input-count"
          data-count={current.length}
          data-at-max={atMax || undefined}
          className={cn(
            "font-dotmatrix text-xs text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            atMax && "text-rx-amber",
          )}
        >
          <span key={current.length} className="s02-pop-in inline-block" style={{ animationDuration: "250ms" }}>
            {current.length}{maxTokens === undefined ? "" : `/${maxTokens}`} tokens
          </span>
        </span>
      </div>
      <div
        onClick={() => inputRef.current?.focus()}
        className={cn(
          "flex min-h-11 w-full flex-wrap items-center gap-1.5 rounded-lg bg-muted/40 px-2 py-1.5 transition-[background-color,box-shadow] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-muted/60 focus-within:bg-muted/70 focus-within:ring-3 focus-within:ring-ring/50 sm:min-h-9",
          disabled && "pointer-events-none opacity-50",
        )}
      >
        {current.map((token) => (
          <Chip
            key={token}
            variant="secondary"
            className="s02-pop-in"
            style={{ animationDuration: "200ms" }}
            onRemove={() => apply(current.filter((t) => t !== token))}
            removeLabel={`Remove ${token}`}
          >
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
          className="min-h-9 min-w-24 flex-1 bg-transparent text-sm font-normal text-foreground outline-none placeholder:text-muted-foreground/60 sm:min-h-6"
        />
      </div>
    </div>
  )
}

export { TokenInput }
