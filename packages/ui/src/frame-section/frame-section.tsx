import { cn } from "@kumi/utils"

import type { FrameSectionProps } from "./frame-section.types"
import { frameSectionVariants, type FrameSectionVariantProps } from "./frame-section.variants"

function FrameSection({
  title,
  description,
  meta,
  actions,
  variant,
  density,
  className,
  children,
  ...props
}: FrameSectionProps & FrameSectionVariantProps) {
  const hasHeader = Boolean(title || description || meta || actions)

  return (
    <section
      data-slot="frame-section"
      data-variant={variant ?? "default"}
      data-density={density ?? "comfortable"}
      className={cn(frameSectionVariants({ variant, density }), className)}
      {...props}
    >
      {hasHeader ? (
        <div
          data-slot="frame-section-header"
          className="mb-3 flex items-start justify-between gap-3"
        >
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1">
              {title ? (
                <span
                  data-slot="frame-section-title"
                  className="truncate text-sm font-normal text-foreground"
                >
                  {title}
                </span>
              ) : null}
              {meta ? (
                <span
                  key={meta}
                  data-slot="frame-section-meta"
                  className="shrink-0 font-dotmatrix text-[0.65rem] tracking-wider text-muted-foreground uppercase motion-safe:[animation:s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
                >
                  {meta}
                </span>
              ) : null}
            </div>
            {description ? (
              <span
                data-slot="frame-section-description"
                className="text-xs font-normal text-muted-foreground"
              >
                {description}
              </span>
            ) : null}
          </div>
          {actions ? (
            <div data-slot="frame-section-actions" className="flex shrink-0 items-center gap-2">
              {actions}
            </div>
          ) : null}
        </div>
      ) : null}
      {children ? (
        <div
          data-slot="frame-section-body"
          className="min-w-0 motion-safe:[animation:s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:animate-none"
        >
          {children}
        </div>
      ) : null}
    </section>
  )
}

export { FrameSection }
