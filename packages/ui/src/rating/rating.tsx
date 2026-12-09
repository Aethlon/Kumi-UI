import * as React from "react"
import { Star, ThumbsDown, ThumbsUp } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

function Rating({
  mode = "stars",
  max = 5,
  value,
  defaultValue = 4,
  readOnly = false,
  onValueChange,
  className,
}: {
  mode?: "stars" | "thumbs"
  max?: number
  value?: number
  defaultValue?: number
  readOnly?: boolean
  onValueChange?: (next: number) => void
  className?: string
}) {
  const [internal, setInternal] = React.useState(defaultValue)
  const [hover, setHover] = React.useState<number | null>(null)
  const current = value ?? internal
  const shown = hover ?? current

  function commit(next: number) {
    if (readOnly) return
    const cleared = next === current ? 0 : next
    if (value === undefined) setInternal(cleared)
    onValueChange?.(cleared)
  }

  if (mode === "thumbs") {
    return (
      <div
        data-slot="rating"
        role="group"
        aria-label="Rate response"
        className={cn("inline-flex items-center gap-1.5", className)}
      >
        {(
          [
            { val: 1, label: "Helpful", icon: ThumbsUp },
            { val: -1, label: "Not helpful", icon: ThumbsDown },
          ] as const
        ).map((entry) => {
          const Icon = entry.icon
          const selected = current === entry.val
          return (
            <button
              key={entry.val}
              type="button"
              aria-pressed={selected}
              aria-label={entry.label}
              onClick={() => commit(entry.val)}
              className={cn(
                "grid size-10 place-items-center rounded-lg transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:size-8",
                selected
                  ? "bg-foreground text-background"
                  : "bg-muted/45 text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <Icon size={15} weight={selected ? "fill" : "light"} aria-hidden />
            </button>
          )
        })}
      </div>
    )
  }

  return (
    <div
      data-slot="rating"
      role="radiogroup"
      aria-label={`Rating ${current} out of ${max}`}
      className={cn("inline-flex items-center gap-1", className)}
    >
      {Array.from({ length: max }, (_, idx) => {
        const starVal = idx + 1
        const filled = shown >= starVal
        const half = !filled && shown >= starVal - 0.5
        return (
          <button
            key={starVal}
            type="button"
            disabled={readOnly}
            aria-label={`${starVal} out of ${max} stars`}
            aria-checked={Math.round(current) === starVal}
            role="radio"
            onMouseEnter={() => !readOnly && setHover(starVal)}
            onMouseLeave={() => !readOnly && setHover(null)}
            onClick={() => commit(starVal)}
            className="grid size-9 place-items-center rounded-md text-foreground transition-transform duration-150 hover:scale-110 disabled:pointer-events-none outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:size-7"
          >
            <Star
              size={16}
              weight={filled ? "fill" : half ? "duotone" : "light"}
              className={filled || half ? "text-foreground" : "text-muted-foreground/50"}
              aria-hidden
            />
          </button>
        )
      })}
      <span className="ml-1.5 font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {current}/{max}
      </span>
    </div>
  )
}

export { Rating }
