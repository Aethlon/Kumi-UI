import { cn } from "@kumi/utils"

import type { FormRowProps } from "./form-row.types"
import { formRowVariants, type FormRowVariantProps } from "./form-row.variants"

function FormRow({
  className,
  columns,
  gap,
  children,
  ...props
}: FormRowProps & FormRowVariantProps) {
  return (
    <div
      data-slot="form-row"
      data-columns={columns ?? "two"}
      className={cn(formRowVariants({ columns, gap }), className)}
      {...props}
    >
      {children}
    </div>
  )
}

export { FormRow }
