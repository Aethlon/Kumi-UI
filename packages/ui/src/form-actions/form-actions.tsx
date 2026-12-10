import { cn } from "@kumi/utils"

import type { FormActionsProps } from "./form-actions.types"
import { formActionsVariants, type FormActionsVariantProps } from "./form-actions.variants"

function FormActions({
  className,
  align,
  variant,
  status,
  children,
  ...props
}: FormActionsProps & FormActionsVariantProps) {
  return (
    <div
      data-slot="form-actions"
      className={cn(formActionsVariants({ align, variant }), className)}
      {...props}
    >
      {status ? (
        <span data-slot="form-actions-status" className="min-w-0 flex-1 basis-full text-sm font-normal text-muted-foreground sm:basis-auto">
          {status}
        </span>
      ) : null}
      {children}
    </div>
  )
}

export { FormActions }
