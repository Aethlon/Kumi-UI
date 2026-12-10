import * as React from "react"

import { Chip } from "../chip/chip"
import { cn } from "@kumi/utils"

/*
 * TagInput - tokenizing input. Enter or comma adds, Backspace on an
 * empty draft removes the last tag. Chips are the shared Chip primitive,
 * so they inherit its micro-interactions: press scale(0.98) at 120ms,
 * a 500ms long-press hold (with progress bar) that arms a "Remove?"
 * confirm instead of deleting, and the always-visible x button.
 * Committing only duplicates shakes the surface once (<=200ms).
 */
function TagInput({
  tags,
  defaultTags = [],
  onTagsChange,
  placeholder = "Add a tag...",
  className,
}: {
  tags?: string[]
  defaultTags?: string[]
  onTagsChange?: (tags: string[]) => void
  placeholder?: string
  className?: string
}) {
  const [internal, setInternal] = React.useState<string[]>(defaultTags)
  const [draft, setDraft] = React.useState("")
  const [shaking, setShaking] = React.useState(false)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const rootRef = React.useRef<HTMLDivElement>(null)
  const shakeTimer = React.useRef<number | null>(null)
  const current = tags ?? internal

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

  function commit() {
    const parts = draft.split(",").map((t) => t.trim()).filter(Boolean)
    const next = [...current, ...parts]
    const deduped = Array.from(new Set(next))
    if (parts.length > 0 && deduped.length === current.length) {
      triggerShake()
    }
    apply(deduped)
    setDraft("")
  }

  function apply(next: string[]) {
    const deduped = Array.from(new Set(next))
    if (tags === undefined) setInternal(deduped)
    onTagsChange?.(deduped)
  }

  return (
    <div
      ref={rootRef}
      data-slot="tag-input"
      data-shaking={shaking || undefined}
      onClick={() => inputRef.current?.focus()}
      className={cn(
        "flex min-h-11 w-full max-w-sm flex-wrap items-center gap-1.5 rounded-lg bg-muted/40 px-2 py-1.5 transition-[background-color,box-shadow] duration-[120ms] ease-[var(--ease-snappy)] outline-none motion-reduce:transition-none hover:bg-muted/60 focus-within:bg-muted focus-within:ring-2 focus-within:ring-ring/50 sm:min-h-9",
        className,
      )}
    >
      {current.map((tag) => (
        <Chip
          key={tag}
          variant="secondary"
          className="s02-pop-in"
          style={{ animationDuration: "200ms" }}
          onRemove={() => apply(current.filter((t) => t !== tag))}
          removeLabel={`Remove ${tag}`}
        >
          {tag}
        </Chip>
      ))}
      <input
        ref={inputRef}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === ",") {
            event.preventDefault()
            commit()
          } else if (event.key === "Backspace" && draft === "" && current.length > 0) {
            apply(current.slice(0, -1))
          }
        }}
        placeholder={current.length === 0 ? placeholder : ""}
        aria-label="New tag"
        className="min-h-9 min-w-24 flex-1 bg-transparent text-sm font-normal text-foreground outline-none placeholder:text-muted-foreground/60 sm:min-h-6"
      />
    </div>
  )
}

export { TagInput }
