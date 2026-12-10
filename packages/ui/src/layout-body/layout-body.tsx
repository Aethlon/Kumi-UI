import { cn } from "@kumi/utils"

import type { LayoutBodyProps } from "./layout-body.types"
import {
  layoutBodyVariants,
  type LayoutBodyVariantProps,
} from "./layout-body.variants"

function LayoutBody({
  scroll = false,
  variant,
  density,
  className,
  children,
  ...props
}: LayoutBodyProps & LayoutBodyVariantProps) {
  return (
    <main
      data-slot="layout-body"
      data-scroll={scroll || undefined}
      tabIndex={scroll ? 0 : undefined}
      className={cn(layoutBodyVariants({ variant, density }), className)}
      {...props}
    >
      {children}
    </main>
  )
}

export { LayoutBody }
