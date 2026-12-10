import { Children } from "react"

import { cn } from "@kumi/utils"

import { masonryGridVariants, type MasonryGridVariantProps } from "./masonry-grid.variants"
import type { MasonryGridProps } from "./masonry-grid.types"

function MasonryGrid({
  columns,
  gap,
  balance = true,
  className,
  children,
  ...props
}: MasonryGridProps & MasonryGridVariantProps) {
  return (
    <div
      data-slot="masonry-grid"
      data-columns={columns ?? "3"}
      className={cn(
        masonryGridVariants({ columns, gap }),
        balance ? "[column-fill:balance]" : "[column-fill:auto]",
        "s02-list-in",
        className,
      )}
      {...props}
    >
      {Children.map(children, (child, index) => (
        <div
          key={index}
          data-slot="masonry-grid-item"
          className="break-inside-avoid"
        >
          {child}
        </div>
      ))}
    </div>
  )
}

export { MasonryGrid }
