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
      data-required={required || undefined}
      data-optional={!required && optional ? true : undefined}
      data-state={required ? "required" : optional ? "optional" : "plain"}
      className={cn(fieldLabelVariants({ size }), "cursor-pointer", className)}
      {...props}
    >
      <span key={required ? "required" : optional ? "optional" : "plain"} className="s02-pop-in min-w-0">
        {children}
      </span>
      {required ? <RequiredMark size={size === "sm" ? "sm" : "default"} /> : null}
      {!required && optional ? (
        <span className="s02-pop-in font-dotmatrix text-xs text-muted-foreground">(optional)</span>
      ) : null}
    </label>
  )
}

export { FieldLabel }
