import { cn } from "@kumi/utils"

import {
  bentoGridItemVariants,
  bentoGridVariants,
  type BentoGridItemVariantProps,
  type BentoGridVariantProps,
} from "./bento-grid.variants"
import type { BentoGridItemProps, BentoGridProps } from "./bento-grid.types"

function BentoGrid({
  columns,
  gap,
  className,
  children,
  ...props
}: BentoGridProps & BentoGridVariantProps) {
  return (
    <div
      data-slot="bento-grid"
      data-columns={columns ?? "4"}
      className={cn(bentoGridVariants({ columns, gap }), className)}
      {...props}
    >
      {children}
    </div>
  )
}

function BentoGridItem({
  colSpan = "1",
  rowSpan = "1",
  surface,
  className,
  children,
  ...props
}: BentoGridItemProps & BentoGridItemVariantProps) {
  return (
    <div
      data-slot="bento-grid-item"
      data-col-span={colSpan}
      data-row-span={rowSpan}
      className={cn(bentoGridItemVariants({ colSpan, rowSpan, surface }), className)}
      {...props}
    >
      {children}
    </div>
  )
}

export { BentoGrid, BentoGridItem }
