import { cn } from "@kumi/utils"

import type { LayoutWrapperProps } from "./layout-wrapper.types"
import {
  layoutWrapperVariants,
  type LayoutWrapperVariantProps,
} from "./layout-wrapper.variants"

function LayoutWrapper({
  width,
  gutter,
  className,
  children,
  ...props
}: LayoutWrapperProps & LayoutWrapperVariantProps) {
  return (
    <div
      data-slot="layout-wrapper"
      data-width={width ?? "contained"}
      className={cn(layoutWrapperVariants({ width, gutter }), className)}
      {...props}
    >
      {children}
    </div>
  )
}

export { LayoutWrapper }
