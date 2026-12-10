import { cn } from "@kumi/utils"

import { stackLayoutVariants, type StackLayoutVariantProps } from "./stack-layout.variants"
import type { StackLayoutProps } from "./stack-layout.types"

function StackLayout({
  variant,
  size,
  align,
  className,
  children,
  ...props
}: StackLayoutProps & StackLayoutVariantProps) {
  return (
    <div
      data-slot="stack-layout"
      data-align={align ?? "stretch"}
      data-size={size ?? "default"}
      className={cn(
        stackLayoutVariants({ variant, size, align }),
        variant === "divided" && "s02-list-in",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export { StackLayout }
