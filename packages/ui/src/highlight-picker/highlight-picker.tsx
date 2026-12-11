import * as React from "react"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import { highlightPickerVariants, type HighlightPickerVariantProps } from "./highlight-picker.variants"
import type { HighlightMark, HighlightPickerProps } from "./highlight-picker.types"

const DEFAULT_MARKS: HighlightMark[] = [
  { value: "amber", label: "Needs review", className: "bg-rx-amber/40" },
  { value: "emerald", label: "Verified", className: "bg-rx-emerald/35" },
  { value: "sky", label: "Cited", className: "bg-rx-sky/35" },
  { value: "rose", label: "Flagged", className: "bg-rx-rose/35" },
  { value: "violet", label: "Draft", className: "bg-rx-violet/30" },
]

function HighlightPicker({
  label = "Highlight",
  marks = DEFAULT_MARKS,
  value,
  defaultValue = "amber",
  onValueChange,
  text = "Select a mark, then watch the highlighted clause update in the demo sentence below.",
  highlightText = "highlighted clause",
  disabled = false,
  variant,
  size,
  className,
  id,
  ...props
}: HighlightPickerProps & HighlightPickerVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const groupId = id ?? `highlight-${generatedId}`
  const [internal, setInternal] = React.useState(defaultValue)
  const current = value ?? internal
  const selected = marks.find((mark) => mark.value === current)

  function select(next: string) {
    if (disabled) return
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  const at = highlightText ? text.indexOf(highlightText) : -1

  return (
    <div data-slot="highlight-picker" className={cn(highlightPickerVariants({ variant, size }), className)} {...props}>
      <div className="flex items-center justify-between gap-2">
        <span id={`${groupId}-label`} className="text-xs font-normal text-muted-foreground">
          {label}
        </span>
        {selected ? (
          <Badge variant="secondary" className="font-dotmatrix">
            {selected.label}
          </Badge>
        ) : (
          <Badge variant="outline" className="font-dotmatrix">
            none
          </Badge>
        )}
      </div>
      <div role="group" aria-labelledby={`${groupId}-label`} className="flex flex-wrap items-center gap-1.5">
        {marks.map((mark) => {
          const active = mark.value === current
          return (
            <button
              key={mark.value}
              type="button"
              aria-label={`Highlight ${mark.label}`}
              aria-pressed={active}
              disabled={disabled}
              onClick={() => select(mark.value)}
              className={cn(
                "inline-flex min-h-11 touch-manipulation items-center gap-1.5 rounded-lg px-2.5 text-xs font-normal outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 sm:min-h-8",
                active ? "bg-accent text-foreground shadow-[var(--shadow-surface)]" : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <span aria-hidden className={cn("rounded-sm px-1 font-normal text-foreground", mark.className)}>
                Ag
              </span>
              {mark.label}
            </button>
          )
        })}
        <Button type="button" variant="ghost" size="sm" className="min-h-11 touch-manipulation active:scale-[0.98] sm:min-h-9" disabled={disabled || !current} onClick={() => select("")}>
          Clear
        </Button>
      </div>
      <p className="text-sm font-normal text-foreground">
        {at >= 0 && selected ? (
          <>
            {text.slice(0, at)}
            <mark data-mark={selected.value} className={cn("rounded-sm px-0.5 text-foreground transition-[background-color] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none", selected.className)}>{highlightText}</mark>
            {text.slice(at + highlightText.length)}
          </>
        ) : (
          text
        )}
      </p>
    </div>
  )
}

export { HighlightPicker, DEFAULT_MARKS as DEFAULT_HIGHLIGHT_MARKS }
