import { cn } from "@kumi/utils"

import {
  sectionHeaderContentVariants,
  sectionHeaderVariants,
  type SectionHeaderContentVariantProps,
  type SectionHeaderVariantProps,
} from "./section-header.variants"
import type { SectionHeaderProps } from "./section-header.types"

function SectionHeader({
  eyebrow,
  title,
  description,
  meta,
  actions,
  headingLevel = 2,
  align = "start",
  surface,
  size,
  className,
  children,
  ...props
}: SectionHeaderProps & SectionHeaderVariantProps & SectionHeaderContentVariantProps) {
  const Heading = (`h${headingLevel}`) as "h2" | "h3" | "h4"
  const titleSize =
    size === "lg"
      ? "text-2xl sm:text-3xl"
      : size === "sm"
        ? "text-lg"
        : "text-xl sm:text-2xl"

  return (
    <header
      data-slot="section-header"
      data-align={align}
      className={cn(sectionHeaderVariants({ surface }), className)}
      {...props}
    >
      <div className={sectionHeaderContentVariants({ align })}>
        {eyebrow ? (
          <span className="font-dotmatrix text-xs tracking-wider text-brand uppercase">{eyebrow}</span>
        ) : null}
        {title || actions ? (
          <div
            className={cn(
              "flex w-full flex-col gap-2",
              align === "start" ? "sm:flex-row sm:items-start sm:justify-between" : "items-center",
            )}
          >
            <div className={cn("flex min-w-0 flex-col gap-1.5", align === "center" && "items-center text-center")}>
              {title ? (
                <Heading
                  data-slot="section-header-title"
                  className={cn("max-w-2xl font-semibold tracking-tight text-balance text-foreground", titleSize)}
                >
                  {title}
                </Heading>
              ) : null}
              {description ? (
                <p data-slot="section-header-description" className="max-w-2xl text-sm font-normal text-pretty text-muted-foreground">
                  {description}
                </p>
              ) : null}
            </div>
            {actions ? (
              <div data-slot="section-header-actions" className="flex shrink-0 flex-wrap items-center gap-2">
                {actions}
              </div>
            ) : null}
          </div>
        ) : null}
        {meta ? (
          <p data-slot="section-header-meta" className="font-dotmatrix text-xs text-muted-foreground">
            {meta}
          </p>
        ) : null}
      </div>
      {children ? (
        <div data-slot="section-header-content" className="mt-3 w-full">
          {children}
        </div>
      ) : null}
    </header>
  )
}

export { SectionHeader }
