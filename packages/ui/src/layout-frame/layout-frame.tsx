import { cn } from "@kumi/utils"

import type { LayoutFrameProps } from "./layout-frame.types"
import {
  layoutFrameVariants,
  type LayoutFrameVariantProps,
} from "./layout-frame.variants"

function LayoutFrame({
  fillHeight = false,
  variant,
  className,
  children,
  ...props
}: LayoutFrameProps & LayoutFrameVariantProps) {
  return (
    <div
      data-slot="layout-frame"
      data-fill={fillHeight || undefined}
      className={cn(layoutFrameVariants({ variant }), className)}
      {...props}
    >
      {children}
    </div>
  )
}

export { LayoutFrame }
