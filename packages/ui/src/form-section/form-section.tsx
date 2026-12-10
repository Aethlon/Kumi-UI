import { cn } from "@kumi/utils"

import type { FormSectionProps } from "./form-section.types"
import { formSectionVariants, type FormSectionVariantProps } from "./form-section.variants"

function FormSection({
  className,
  variant,
  size,
  title,
  description,
  meta,
  children,
  ...props
}: FormSectionProps & FormSectionVariantProps) {
  const hasHeader = title !== undefined || description !== undefined || meta !== undefined

  return (
    <section data-slot="form-section" className={cn(formSectionVariants({ variant, size }), className)} {...props}>
      {hasHeader ? (
        <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div className="grid min-w-0 gap-1">
            {title ? (
              <h2 className="text-base font-semibold text-foreground">{title}</h2>
            ) : null}
            {description ? (
              <p className="text-sm font-normal text-muted-foreground">{description}</p>
            ) : null}
          </div>
          {meta ? <div className="shrink-0">{meta}</div> : null}
        </div>
      ) : null}
      {children}
    </section>
  )
}

export { FormSection }
