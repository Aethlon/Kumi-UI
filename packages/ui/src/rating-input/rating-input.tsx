import * as React from "react"

import { cn } from "@kumi/utils"

function RatingInput({
  value,
  defaultValue = 0,
  onValueChange,
  max = 5,
  label = "Rating",
  disabled = false,
  className,
}: {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  max?: number
  label?: string
  disabled?: boolean
  className?: string
}) {
  const [internal, setInternal] = React.useState(defaultValue)
  const [hovered, setHovered] = React.useState<number | null>(null)
  const current = value ?? internal
  const shown = hovered ?? current
  const btnRefs = React.useRef<Array<HTMLButtonElement | null>>([])

  function select(next: number) {
    if (disabled) return
    const valueToSet = next === current ? 0 : next
    if (value === undefined) setInternal(valueToSet)
    onValueChange?.(valueToSet)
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
    <div
      role="radiogroup"
      aria-label={label}
      data-slot="rating-input"
      data-value={current}
      data-disabled={disabled || undefined}
      className={cn("inline-flex items-center gap-1", className)}
      onMouseLeave={() => setHovered(null)}
      onKeyDown={handleKeyDown}
    >
      {Array.from({ length: max }, (_, index) => index + 1).map((star) => (
        <button
          key={star}
          ref={(el) => {
            btnRefs.current[star - 1] = el
          }}
          type="button"
          role="radio"
          aria-checked={star === current}
          aria-label={`${star} of ${max}`}
          tabIndex={star === current || (current === 0 && star === 1) ? 0 : -1}
          disabled={disabled}
          data-filled={star <= shown || undefined}
          onClick={() => select(star)}
          onMouseEnter={() => !disabled && setHovered(star)}
          onFocus={() => !disabled && setHovered(star)}
          onBlur={() => setHovered(null)}
          className={cn(
            "flex size-8 touch-manipulation items-center justify-center rounded-lg text-xl leading-none outline-none transition-[color,transform,background-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-accent focus-visible:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.92] motion-safe:hover:scale-110 disabled:pointer-events-none disabled:opacity-50 pointer-coarse:min-h-11 pointer-coarse:min-w-11",
            star <= shown ? "text-brand" : "text-muted-foreground/40",
          )}
        >
          <span aria-hidden>{star <= shown ? "★" : "☆"}</span>
        </button>
      ))}
      <span aria-live="polite" className="pl-1 font-dotmatrix text-xs text-muted-foreground">
        <span key={shown} className="s02-list-in inline-block">
          <span>{shown > 0 ? `${shown}/${max}` : "—"}</span>
        </span>
      </span>
    </div>
  )
}

export { RatingInput }
