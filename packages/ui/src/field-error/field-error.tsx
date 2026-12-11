import { TriangleAlertIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import type { FieldErrorProps } from "./field-error.types"
import { fieldErrorVariants, type FieldErrorVariantProps } from "./field-error.variants"

function FieldError({
  className,
  size,
  children,
  role,
  ...props
}: FieldErrorProps & FieldErrorVariantProps) {
  if (children === null || children === undefined || children === "") {
    return null
  }

  return (
    <p
      data-slot="field-error"
      data-state="error"
      role={role ?? "alert"}
      className={cn(fieldErrorVariants({ size }), className)}
      {...props}
    >
      <TriangleAlertIcon aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-rx-rose" />
      <span className="min-w-0">{children}</span>
    </p>
  )
}

export { FieldError }
