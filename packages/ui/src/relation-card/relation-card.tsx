import { ArrowRightIcon as ArrowRight } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import type { RelationCardProps } from "./relation-card.types"
import { relationCardVariants, type RelationCardVariantProps } from "./relation-card.variants"

function clampPct(value: number) {
  return Math.min(100, Math.max(0, value * 100))
}

/*
 * RelationCard — one subject → predicate → object triple on a single
 * wrapping row. The predicate is the only brand-tinted element; the
 * entities stay neutral outline chips so the relation reads first.
 */
function RelationCard({
  subject,
  predicate,
  objectLabel,
  confidence,
  source,
  variant,
  size,
  selected = false,
  onSelect,
  className,
  ...props
}: RelationCardProps & Omit<RelationCardVariantProps, "selected">) {
  const interactive = typeof onSelect === "function"

  return (
    <div
      data-slot="relation-card"
      data-selected={selected || undefined}
      aria-pressed={interactive ? selected : undefined}
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-label={`${subject} ${predicate} ${objectLabel}${interactive && selected ? ", selected" : ""}`}
      onClick={
        interactive ? () => onSelect({ subject, predicate, objectLabel }) : undefined
      }
      onKeyDown={
        interactive
          ? (event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault()
                onSelect({ subject, predicate, objectLabel })
              }
            }
          : undefined
      }
      className={cn(
        relationCardVariants({ variant, size, selected }),
        interactive &&
          "min-h-11 cursor-pointer active:scale-[0.99] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none motion-reduce:active:scale-100",
        className,
      )}
      {...props}
    >
      <Badge variant="outline" className="max-w-full truncate text-xs font-normal text-foreground">
        {subject}
      </Badge>
      <ArrowRight size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
      <span className="inline-flex shrink-0 items-center rounded-md bg-brand/10 px-1.5 py-0.5 font-dotmatrix text-xs text-brand">
        {predicate}
      </span>
      <ArrowRight size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
      <Badge variant="outline" className="max-w-full truncate text-xs font-normal text-foreground">
        {objectLabel}
      </Badge>

      {confidence !== undefined ? (
        <span className="ml-auto inline-flex items-center gap-1.5">
          <span
            role="img"
            aria-label={`Confidence ${Math.round(clampPct(confidence))} percent`}
            className="h-1.5 w-16 overflow-hidden rounded-full bg-muted"
          >
            <span
              className="block h-full rounded-full bg-brand transition-[width] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
              style={{ width: `${clampPct(confidence)}%` }}
            />
          </span>
          <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
            {Math.round(clampPct(confidence))}%
          </span>
        </span>
      ) : null}

      {source ? (
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">{source}</span>
      ) : null}
    </div>
  )
}

export { RelationCard }
