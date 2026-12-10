import { cn } from "@kumi/utils"

import {
  specimenFrameBodyVariants,
  specimenFrameVariants,
  type SpecimenFrameBodyVariantProps,
  type SpecimenFrameVariantProps,
} from "./specimen-frame.variants"
import type { SpecimenFrameProps } from "./specimen-frame.types"

function SpecimenFrame({
  index,
  label,
  description,
  meta,
  actions,
  variant,
  size,
  className,
  children,
  ...props
}: SpecimenFrameProps & SpecimenFrameVariantProps & SpecimenFrameBodyVariantProps) {
  const hasHeader = Boolean(index || label || description || meta || actions)

  return (
    <section
      data-slot="specimen-frame"
      className={cn(specimenFrameVariants({ variant }), className)}
      {...props}
    >
      {hasHeader ? (
        <header
          data-slot="specimen-frame-header"
          className="flex min-w-0 items-center gap-3 border-b border-border/35 bg-muted/40 px-4 py-2.5"
        >
          {index ? (
            <span
              data-slot="specimen-frame-index"
              className="shrink-0 rounded-md border border-border/35 bg-background px-1.5 py-0.5 font-dotmatrix text-xs text-muted-foreground"
            >
              {index}
            </span>
          ) : null}
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            {label ? (
              <span
                data-slot="specimen-frame-label"
                className="truncate text-sm font-normal text-foreground"
              >
                {label}
              </span>
            ) : null}
            {description ? (
              <span
                data-slot="specimen-frame-description"
                className="truncate text-xs font-normal text-muted-foreground"
              >
                {description}
              </span>
            ) : null}
          </div>
          {meta ? (
            <span
              data-slot="specimen-frame-meta"
              className="shrink-0 font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase"
            >
              {meta}
            </span>
          ) : null}
          {actions ? (
            <div
              data-slot="specimen-frame-actions"
              className="flex shrink-0 items-center gap-2"
            >
              {actions}
            </div>
          ) : null}
        </header>
      ) : null}
      <div
        data-slot="specimen-frame-body"
        className={specimenFrameBodyVariants({ size })}
      >
        {children}
      </div>
    </section>
  )
}

export { SpecimenFrame }
