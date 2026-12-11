import { cn } from "@kumi/utils"

import type { FieldHintProps } from "./field-hint.types"
import { fieldHintVariants, type FieldHintVariantProps } from "./field-hint.variants"

function FieldHint({
  className,
  size,
  tone,
  children,
  ...props
}: FieldHintProps & FieldHintVariantProps) {
  if (children === null || children === undefined || children === "") {
    return null
  }

  return (
    <p
      data-slot="field-hint"
      data-state="hint"
      className={cn(fieldHintVariants({ size, tone }), className)}
      {...props}
    >
      {children}
    </p>
  )
}

export { FieldHint }
