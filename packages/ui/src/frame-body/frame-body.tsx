import { cn } from "@kumi/utils"

import type { FrameBodyProps } from "./frame-body.types"
import { frameBodyVariants, type FrameBodyVariantProps } from "./frame-body.variants"

function FrameBody({
  scroll = false,
  variant,
  density,
  className,
  children,
  ...props
}: FrameBodyProps & FrameBodyVariantProps) {
  return (
    <div
      data-slot="frame-body"
      data-scroll={scroll || undefined}
      className={cn(frameBodyVariants({ variant, density }), className)}
      {...props}
    >
      {children}
    </div>
  )
}

export { FrameBody }
