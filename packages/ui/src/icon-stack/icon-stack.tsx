import * as React from "react"

import { cn } from "@kumi/utils"

import {
  iconStackItemVariants,
  iconStackVariants,
  type IconStackItemVariantProps,
  type IconStackVariantProps,
} from "./icon-stack.variants"
import type { IconStackProps } from "./icon-stack.types"

function IconStack({
  items,
  max,
  overflowCount,
  label,
  size,
  className,
  children,
  ...props
}: IconStackProps & IconStackVariantProps) {
  if (!items && !children) return null
  if (items && items.length === 0 && !children) return null

  const limit = typeof max === "number" && max > 0 ? Math.floor(max) : undefined
  const visible = items && limit !== undefined ? items.slice(0, limit) : items
  const derived = items && visible ? Math.max(0, items.length - visible.length) : 0
  const hidden = overflowCount ?? derived
  const chipSize: NonNullable<IconStackItemVariantProps["size"]> =
    size ?? "default"

  return (
    <div
      data-slot="icon-stack"
      role="group"
      aria-label={label}
      className={cn(iconStackVariants({ size }), className)}
      {...props}
    >
      {visible
        ? visible.map((item, index) => (
            <span
              key={item.label}
              data-slot="icon-stack-item"
              data-tone={item.tone ?? "neutral"}
              role="img"
              aria-label={item.label}
              title={item.label}
              tabIndex={0}
              style={{ animationDelay: `${Math.min(index, 9) * 40}ms` }}
              className={cn(
                iconStackItemVariants({ size: chipSize, tone: item.tone }),
                "motion-safe:[animation:s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none",
              )}
            >
              <span aria-hidden className="inline-flex">
                {item.icon}
              </span>
            </span>
          ))
        : children}
      {hidden > 0 ? (
        <span
          data-slot="icon-stack-overflow"
          aria-label={`${hidden} more`}
          style={{ animationDelay: `${Math.min((visible?.length ?? 0), 9) * 40}ms` }}
          className={cn(
            iconStackItemVariants({ size: chipSize, tone: "neutral" }),
            "bg-muted font-dotmatrix hover:bg-accent motion-safe:[animation:s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none",
          )}
        >
          <span aria-hidden>+{hidden}</span>
          <span className="sr-only">{hidden} more</span>
        </span>
      ) : null}
    </div>
  )
}

export { IconStack }
