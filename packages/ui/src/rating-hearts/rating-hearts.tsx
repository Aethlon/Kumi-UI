import * as React from "react"
import { HeartIcon as Heart } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { ratingHeartsVariants, type RatingHeartsVariantProps } from "./rating-hearts.variants"
import type { RatingHeartsProps } from "./rating-hearts.types"

function RatingHearts({
  label = "Rating",
  value,
  defaultValue = 0,
  onValueChange,
  max = 5,
  allowClear = false,
  disabled = false,
  variant,
  size,
  className,
  id,
  ...props
}: RatingHeartsProps & RatingHeartsVariantProps) {
  const generatedId = React.useId()
  const groupId = id ?? generatedId
  const [internal, setInternal] = React.useState(defaultValue)
  const current = value ?? internal
  const [hovered, setHovered] = React.useState<number | null>(null)
  const btnRefs = React.useRef<Array<HTMLButtonElement | null>>([])
  const items = Array.from({ length: max }, (_, i) => i + 1)
  const shown = hovered ?? current

  function select(next: number) {
    if (disabled) return
    const applied = allowClear && next === current ? 0 : next
    if (value === undefined) setInternal(applied)
    onValueChange?.(applied)
  }

  function handleKeyDown(event: React.KeyboardEvent) {
    const idx = Math.max(0, current - 1)
    let next = idx
    if (event.key === "ArrowRight" || event.key === "ArrowUp") next = Math.min(max - 1, idx + 1)
    else if (event.key === "ArrowLeft" || event.key === "ArrowDown") next = Math.max(0, idx - 1)
    else if (event.key === "Home") next = 0
    else if (event.key === "End") next = max - 1
    else return
    event.preventDefault()
    select(next + 1)
    btnRefs.current[next]?.focus()
  }

  return (
    <div data-slot="rating-hearts" className={cn(ratingHeartsVariants({ variant, size }), className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <span id={`${groupId}-label`} className="text-xs font-normal text-muted-foreground">{label}</span>
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          {current > 0 ? `${current} / ${max}` : "Unrated"}
        </span>
      </div>
      <div
        role="radiogroup"
        aria-labelledby={`${groupId}-label`}
        onKeyDown={handleKeyDown}
        onMouseLeave={() => setHovered(null)}
        className="flex flex-wrap items-center gap-1"
      >
        {items.map((n, i) => {
          const active = n <= shown
          const checked = n === current
          return (
            <button
              key={n}
              ref={(el) => { btnRefs.current[i] = el }}
              type="button"
              role="radio"
              aria-checked={checked}
              aria-label={`${n} heart${n > 1 ? "s" : ""}`}
              tabIndex={checked || (current === 0 && n === 1) ? 0 : -1}
              disabled={disabled}
              data-filled={active || undefined}
              onClick={() => select(n)}
              onMouseEnter={() => setHovered(n)}
              onFocus={() => setHovered(n)}
              onBlur={() => setHovered(null)}
              className={cn(
                "inline-flex size-9 touch-manipulation items-center justify-center rounded-lg outline-none transition-[color,transform,background-color] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-accent focus-visible:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.92] motion-safe:hover:scale-105 disabled:pointer-events-none disabled:opacity-50 pointer-coarse:min-h-11 pointer-coarse:min-w-11",
                active ? "text-rx-rose" : "text-muted-foreground",
              )}
            >
              <Heart size={20} weight={active ? "fill" : "light"} aria-hidden />
            </button>
          )
        })}
      </div>
    </div>
  )
}

export { RatingHearts }
