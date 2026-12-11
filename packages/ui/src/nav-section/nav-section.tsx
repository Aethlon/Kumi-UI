import * as React from "react"

import { cn } from "@kumi/utils"

import type { NavSectionProps } from "./nav-section.types"
import {
  navSectionLabelVariants,
  navSectionVariants,
} from "./nav-section.variants"

function NavSection({
  label,
  description,
  action,
  children,
  className,
  variant = "default",
  size = "md",
  id,
  ...props
}: NavSectionProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const labelId = label ? `${id ?? "nav-section"}-${generatedId}-label` : undefined
  const descriptionId = description
    ? `${id ?? "nav-section"}-${generatedId}-description`
    : undefined

  return (
    <div
      data-slot="nav-section"
      data-variant={variant}
      data-size={size}
      id={id}
      role="group"
      aria-labelledby={label ? labelId : undefined}
      aria-describedby={description ? descriptionId : undefined}
      className={cn(navSectionVariants({ variant, size }), className)}
      {...props}
    >
      {label || description || action ? (
        <div data-slot="nav-section-header" className="flex items-start gap-2 px-2">
          <div className="min-w-0 flex-1">
            {label ? (
              <p
                id={labelId}
                data-slot="nav-section-label"
                className={navSectionLabelVariants({ variant })}
              >
                {label}
              </p>
            ) : null}
            {description ? (
              <p
                id={descriptionId}
                className="mt-0.5 truncate text-xs font-normal text-muted-foreground"
              >
                {description}
              </p>
            ) : null}
          </div>
          {action ? <div className="flex shrink-0 items-center gap-1">{action}</div> : null}
        </div>
      ) : null}
      <div className="flex min-w-0 flex-col gap-0.5">{children}</div>
    </div>
  )
}

export { NavSection }
