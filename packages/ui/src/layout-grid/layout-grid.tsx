import { cn } from "@kumi/utils"

import {
  layoutGridItemVariants,
  layoutGridVariants,
  type LayoutGridItemVariantProps,
  type LayoutGridVariantProps,
} from "./layout-grid.variants"
import type { LayoutGridItemProps, LayoutGridProps, LayoutGridSpan } from "./layout-grid.types"

const SPAN_CLASSES: Record<LayoutGridSpan, string> = {
  "1": "sm:col-span-1",
  "2": "sm:col-span-2",
  "3": "sm:col-span-3",
  "4": "sm:col-span-4",
  "6": "sm:col-span-6",
  "8": "sm:col-span-8",
  "12": "sm:col-span-12",
}

function LayoutGrid({
  variant,
  size,
  className,
  children,
  ...props
}: LayoutGridProps & LayoutGridVariantProps) {
  return (
    <div
      data-slot="layout-grid"
      data-variant={variant ?? "three"}
      className={cn(layoutGridVariants({ variant, size }), className)}
      {...props}
    >
      {children}
    </div>
  )
}

function LayoutGridItem({
  span,
  active = false,
  variant,
  className,
  children,
  ...props
}: LayoutGridItemProps & LayoutGridItemVariantProps) {
  return (
    <div
      data-slot="layout-grid-item"
      data-span={span}
      data-active={active || undefined}
      className={cn(
        layoutGridItemVariants({ variant }),
        span && SPAN_CLASSES[span],
        active && "border-brand/60 bg-accent",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export { LayoutGrid, LayoutGridItem }
