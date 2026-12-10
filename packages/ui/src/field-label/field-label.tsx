import { cn } from "@kumi/utils"

import { RequiredMark } from "../required-mark/required-mark"

import type { FieldLabelProps } from "./field-label.types"
import { fieldLabelVariants, type FieldLabelVariantProps } from "./field-label.variants"

function FieldLabel({
  className,
  required = false,
  optional = false,
  size,
  children,
  ...props
}: FieldLabelProps & FieldLabelVariantProps) {
  return (
    <label
      data-slot="field-label"
      className={cn(fieldLabelVariants({ size }), className)}
      {...props}
    >
      <span className="min-w-0">{children}</span>
      {required ? <RequiredMark size={size === "sm" ? "sm" : "default"} /> : null}
      {!required && optional ? (
        <span className="font-dotmatrix text-xs text-muted-foreground">(optional)</span>
      ) : null}
    </label>
  )
}

export { FieldLabel }
