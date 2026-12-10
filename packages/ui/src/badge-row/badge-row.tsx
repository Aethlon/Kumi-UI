import * as React from "react"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { badgeRowVariants, type BadgeRowVariantProps } from "./badge-row.variants"
import type { BadgeRowProps } from "./badge-row.types"

function BadgeRow({
  items,
  max,
  overflowLabel,
  gap,
  className,
  children,
  ...props
}: BadgeRowProps & BadgeRowVariantProps) {
  if (!items && !children) return null
  if (items && items.length === 0 && !children) return null

  const limit =
    typeof max === "number" && max > 0 ? Math.floor(max) : undefined
  const visible = items && limit !== undefined ? items.slice(0, limit) : items
  const hiddenCount = items && visible ? items.length - visible.length : 0
  const overflowText =
    typeof overflowLabel === "function"
      ? overflowLabel(hiddenCount)
      : (overflowLabel ?? `+${hiddenCount}`)

  return (
    <div
      data-slot="badge-row"
      className={cn(badgeRowVariants({ gap }), className)}
      {...props}
    >
      {visible
        ? visible.map((item, index) => (
            <Badge
              key={item.id ?? `${index}-${String(item.label)}`}
              variant={item.variant ?? "secondary"}
              data-slot="badge-row-item"
              className="s02-reveal"
              style={{ animationDuration: "200ms" }}
            >
              {item.icon ? (
                <span aria-hidden className="inline-flex shrink-0 [&>svg]:size-3">
                  {item.icon}
                </span>
              ) : null}
              {item.label}
            </Badge>
          ))
        : children}
      {hiddenCount > 0 ? (
        <Badge
          variant="outline"
          data-slot="badge-row-overflow"
          data-count={hiddenCount}
          aria-label={`${hiddenCount} more`}
          className="font-dotmatrix"
        >
          <span
            key={hiddenCount}
            aria-hidden
            data-slot="badge-row-count"
            className="s02-reveal inline-block tabular-nums"
            style={{ animationDuration: "250ms" }}
          >
            {overflowText}
          </span>
          <span className="sr-only">{hiddenCount} more</span>
        </Badge>
      ) : null}
    </div>
  )
}

export { BadgeRow }
