import { cn } from "@kumi/utils"

import { figcaptionVariants, type FigcaptionVariantProps } from "./figcaption.variants"
import type { FigcaptionProps } from "./figcaption.types"

function Figcaption({
  className,
  variant,
  align,
  children,
  ...props
}: FigcaptionProps & FigcaptionVariantProps) {
  return (
    <figcaption
      data-slot="figcaption"
      data-variant={variant ?? "default"}
      data-align={align ?? "start"}
      className={cn(figcaptionVariants({ variant, align }), className)}
      {...props}
    >
      {children}
    </figcaption>
  )
}

export { Figcaption }
