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
      data-variant={variant ?? "default"}
      data-density={density ?? "comfortable"}
      /* A scrollable region is a keyboard stop of its own so arrow keys can
         scroll it even when its content has nothing focusable. Consumers can
         still override tabIndex through props. */
      tabIndex={scroll ? 0 : undefined}
      className={cn(frameBodyVariants({ variant, density }), className)}
      {...props}
    >
      {children}
    </div>
  )
}

export { FrameBody }
