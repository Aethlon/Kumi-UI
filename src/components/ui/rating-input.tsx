import * as React from "react"

import { cn } from "@/lib/utils"

function RatingInput({
  value,
  defaultValue = 0,
  onValueChange,
  max = 5,
  label = "Rating",
  className,
}: {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  max?: number
  label?: string
  className?: string
}) {
  const [internal, setInternal] = React.useState(defaultValue)
  const [hovered, setHovered] = React.useState<number | null>(null)
  const current = value ?? internal
  const shown = hovered ?? current

  function select(next: number) {
    const valueToSet = next === current ? 0 : next
    if (value === undefined) setInternal(valueToSet)
    onValueChange?.(valueToSet)
  }

  return (
    <div
      role="radiogroup"
      aria-label={label}
      data-slot="rating-input"
      className={cn("inline-flex items-center gap-1", className)}
      onMouseLeave={() => setHovered(null)}
    >
      {Array.from({ length: max }, (_, index) => index + 1).map((star) => (
        <button
          key={star}
          type="button"
          role="radio"
          aria-checked={star === current}
          aria-label={`${star} of ${max}`}
          onClick={() => select(star)}
          onMouseEnter={() => setHovered(star)}
          onFocus={() => setHovered(star)}
          onBlur={() => setHovered(null)}
          className={cn(
            "flex size-8 items-center justify-center rounded-lg text-xl leading-none outline-none transition-all duration-200 ease-[var(--ease-snappy)] hover:scale-110 focus-visible:ring-3 focus-visible:ring-ring/50",
            star <= shown ? "text-brand" : "text-muted-foreground/40",
          )}
        >
          <span aria-hidden>{star <= shown ? "★" : "☆"}</span>
        </button>
      ))}
      <span className="pl-1 font-dotmatrix text-xs text-muted-foreground">
        {shown > 0 ? `${shown}/${max}` : "—"}
      </span>
    </div>
  )
}

export { RatingInput }
