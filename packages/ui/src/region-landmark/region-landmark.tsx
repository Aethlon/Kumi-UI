import * as React from "react"

import { cn } from "@kumi/utils"

import { regionLandmarkVariants, type RegionLandmarkVariantProps } from "./region-landmark.variants"
import type { RegionLandmarkElement, RegionLandmarkProps } from "./region-landmark.types"

function RegionLandmark({
  as = "section",
  label,
  eyebrow,
  title,
  headingLevel = 2,
  description,
  icon,
  actions,
  footer,
  variant,
  size,
  className,
  children,
  ...props
}: RegionLandmarkProps & RegionLandmarkVariantProps) {
  const titleId = React.useId()
  const Tag = as as React.ElementType
  const Heading = headingLevel === 3 ? "h3" : "h2"
  const showHeader = Boolean(eyebrow || title || description || icon || actions)

  return (
    <Tag
      data-slot="region-landmark"
      data-as={as as RegionLandmarkElement}
      aria-label={label}
      aria-labelledby={title ? titleId : undefined}
      className={cn(regionLandmarkVariants({ variant, size }), "px-4 sm:px-6", className)}
      {...props}
    >
      <div className="mx-auto flex w-full min-w-0 max-w-5xl flex-col">
        {showHeader ? (
          <div className="flex min-w-0 flex-wrap items-start justify-between gap-3">
            <div className="flex min-w-0 flex-col gap-2">
              {eyebrow || icon ? (
                <span className="flex items-center gap-2">
                  {icon ? (
                    <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg border border-border/35 bg-muted/50 text-muted-foreground">
                      {icon}
                    </span>
                  ) : null}
                  {eyebrow ? (
                    <span className="truncate font-dotmatrix text-xs text-muted-foreground uppercase">
                      {eyebrow}
                    </span>
                  ) : null}
                </span>
              ) : null}
              {title ? (
                <Heading
                  id={titleId}
                  className="text-xl font-semibold tracking-tight text-foreground text-balance"
                >
                  {title}
                </Heading>
              ) : null}
              {description ? (
                <p className="max-w-2xl text-sm font-normal text-muted-foreground text-pretty">
                  {description}
                </p>
              ) : null}
            </div>
            {actions ? (
              <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>
            ) : null}
          </div>
        ) : null}
        {children ? (
          <div data-slot="region-landmark-body" className={cn(showHeader && "mt-5")}>
            {children}
          </div>
        ) : null}
        {footer ? <div className="mt-5">{footer}</div> : null}
      </div>
    </Tag>
  )
}

export { RegionLandmark }
