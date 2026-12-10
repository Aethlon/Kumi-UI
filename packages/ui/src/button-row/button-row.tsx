import { cn } from "@kumi/utils"

import { buttonRowVariants, type ButtonRowVariantProps } from "./button-row.variants"
import type { ButtonRowProps } from "./button-row.types"

function ButtonRow({
  align,
  gap,
  wrap,
  variant,
  className,
  children,
  ...props
}: ButtonRowProps & ButtonRowVariantProps) {
  return (
    <div
      data-slot="button-row"
      className={cn(buttonRowVariants({ align, gap, wrap, variant }), className)}
      {...props}
    >
      {children}
    </div>
  )
}

export { ButtonRow }
