import { createElement } from "react"

import { cn } from "@kumi/utils"

import { visuallyHiddenVariants, type VisuallyHiddenVariantProps } from "./visually-hidden.variants"
import type { VisuallyHiddenProps } from "./visually-hidden.types"

function VisuallyHidden({
  className,
  variant,
  as = "span",
  children,
  ...props
}: VisuallyHiddenProps & VisuallyHiddenVariantProps) {
  return createElement(
    as,
    {
      "data-slot": "visually-hidden",
      className: cn(visuallyHiddenVariants({ variant }), className),
      ...props,
    },
    children,
  )
}

export { VisuallyHidden }
