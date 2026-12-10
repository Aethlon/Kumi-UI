import { cn } from "@kumi/utils"

import { figureVariants, type FigureVariantProps } from "./figure.variants"
import type { FigureProps } from "./figure.types"

function Figure({
  className,
  variant,
  align,
  children,
  ...props
}: FigureProps & FigureVariantProps) {
  return (
    <figure
      data-slot="figure"
      className={cn(figureVariants({ variant, align }), className)}
      {...props}
    >
      {children}
    </figure>
  )
}

export { Figure }
