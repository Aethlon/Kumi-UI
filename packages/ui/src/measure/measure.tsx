import { cn } from "@kumi/utils"

import { measureVariants, type MeasureVariantProps } from "./measure.variants"
import type { MeasureProps } from "./measure.types"

function Measure({
  size,
  align,
  className,
  children,
  ...props
}: MeasureProps & MeasureVariantProps) {
  return (
    <div
      data-slot="measure"
      className={cn(measureVariants({ size, align }), className)}
      {...props}
    >
      {children}
    </div>
  )
}

export { Measure }
