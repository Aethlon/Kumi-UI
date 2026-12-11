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
  const statusKey = typeof status === "string" || typeof status === "number" ? String(status) : undefined
  return (
    <div
      data-slot="form-actions"
      data-has-status={status ? true : undefined}
      data-variant={variant ?? "default"}
      className={cn(formActionsVariants({ align, variant }), className)}
      {...props}
    >
      {status ? (
        <span
          data-slot="form-actions-status"
          className="min-w-0 flex-1 basis-full text-sm font-normal text-muted-foreground sm:basis-auto"
        >
          <span key={statusKey} className="s02-pop-in inline-block">
            {status}
          </span>
        </span>
      ) : null}
      {children}
    </div>
  )
}

export { FormActions }
