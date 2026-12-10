import { cn } from "@kumi/utils"

import type { LayoutSectionProps } from "./layout-section.types"
import {
  layoutSectionVariants,
  type LayoutSectionVariantProps,
} from "./layout-section.variants"

function LayoutSection({
  title,
  description,
  meta,
  actions,
  variant,
  density,
  className,
  children,
  ...props
}: LayoutSectionProps & LayoutSectionVariantProps) {
  const hasHeader = Boolean(title || description || meta || actions)

  return (
    <section
      data-slot="layout-section"
      className={cn(layoutSectionVariants({ variant, density }), className)}
      {...props}
    >
      {hasHeader ? (
        <div
          data-slot="layout-section-header"
          className="s02-pop-in mb-3 flex items-start justify-between gap-3"
        >
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1">
              {title ? (
                <span
                  data-slot="layout-section-title"
                  className="truncate text-base font-normal tracking-tight text-foreground"
                >
                  {title}
                </span>
              ) : null}
              {meta ? (
                <span
                  key={meta}
                  data-slot="layout-section-meta"
                  className="s02-pop-in shrink-0 font-dotmatrix text-[0.65rem] tracking-wider text-muted-foreground uppercase"
                >
                  {meta}
                </span>
              ) : null}
            </div>
            {description ? (
              <span
                data-slot="layout-section-description"
                className="text-sm font-normal text-muted-foreground"
              >
                {description}
              </span>
            ) : null}
          </div>
          {actions ? (
            <div
              data-slot="layout-section-actions"
              className="flex shrink-0 items-center gap-2 [&_[data-slot=button]]:min-h-11 sm:[&_[data-slot=button]]:min-h-7"
            >
              {actions}
            </div>
          ) : null}
        </div>
      ) : null}
      {children ? (
        <div data-slot="layout-section-body" className="s02-pop-in min-w-0">
          {children}
        </div>
      ) : null}
    </section>
  )
}

export { LayoutSection }
