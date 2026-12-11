import * as React from "react"

import { cn } from "@kumi/utils"

import type { FormGroupProps } from "./form-group.types"
import { formGroupVariants, type FormGroupVariantProps } from "./form-group.variants"

function FormGroup({
  className,
  variant,
  size,
  legend,
  legendId,
  description,
  descriptionId,
  children,
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
  ...props
}: FormGroupProps & FormGroupVariantProps) {
  const generatedId = React.useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const resolvedLegendId = legend ? (legendId ?? `form-group-${generatedId}-legend`) : undefined
  const resolvedDescriptionId = description
    ? (descriptionId ?? `form-group-${generatedId}-description`)
    : undefined

  const descriptionKey = typeof description === "string" || typeof description === "number" ? String(description) : undefined

  return (
    <div
      data-slot="form-group"
      data-has-legend={legend ? true : undefined}
      data-has-description={description ? true : undefined}
      data-variant={variant ?? "default"}
      role="group"
      aria-labelledby={ariaLabelledBy ?? resolvedLegendId}
      aria-describedby={ariaDescribedBy ?? resolvedDescriptionId}
      className={cn(formGroupVariants({ variant, size }), className)}
      {...props}
    >
      {legend ? (
        <div id={resolvedLegendId} className="text-sm font-normal text-foreground">
          {legend}
        </div>
      ) : null}
      {description ? (
        <p id={resolvedDescriptionId} className="-mt-1.5 text-sm font-normal text-muted-foreground">
          <span key={descriptionKey} className="s02-pop-in inline-block">
            {description}
          </span>
        </p>
      ) : null}
      {children}
    </div>
  )
}

export { FormGroup }
