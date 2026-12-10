import { cn } from "@kumi/utils"

import {
  pageHeaderContentVariants,
  pageHeaderVariants,
  type PageHeaderContentVariantProps,
  type PageHeaderVariantProps,
} from "./page-header.variants"
import type { PageHeaderProps } from "./page-header.types"

function PageHeader({
  eyebrow,
  title,
  description,
  meta,
  breadcrumbs,
  actions,
  headingLevel = 1,
  align = "start",
  surface,
  size,
  className,
  children,
  ...props
}: PageHeaderProps & PageHeaderVariantProps & PageHeaderContentVariantProps) {
  const Heading = (`h${headingLevel}`) as "h1" | "h2" | "h3"
  const hasRow = Boolean(title || description || actions)

  return (
    <header
      data-slot="page-header"
      data-align={align}
      className={cn(pageHeaderVariants({ surface, size }), className)}
      {...props}
    >
      <div className={pageHeaderContentVariants({ align })}>
        {breadcrumbs ? (
          <div data-slot="page-header-breadcrumbs" className="flex w-full flex-wrap items-center gap-1">
            {breadcrumbs}
          </div>
        ) : null}
        {eyebrow ? (
          <span className="s02-pop-in font-dotmatrix text-xs tracking-wider text-brand uppercase">
            {eyebrow}
          </span>
        ) : null}
        {hasRow ? (
          <div
            className={cn(
              "flex w-full flex-col gap-3",
              align === "start" ? "sm:flex-row sm:items-start sm:justify-between" : "items-center",
            )}
          >
            <div className={cn("flex min-w-0 flex-col gap-2", align === "center" && "items-center")}>
              {title ? (
                <Heading
                  key={typeof title === "string" ? title : "title"}
                  data-slot="page-header-title"
                  className="s02-pop-in max-w-3xl text-2xl font-semibold tracking-tight text-balance text-foreground sm:text-3xl"
                >
                  {title}
                </Heading>
              ) : null}
              {description ? (
                <p data-slot="page-header-description" className="max-w-2xl text-sm font-normal text-muted-foreground sm:text-base">
                  {description}
                </p>
              ) : null}
              {meta ? (
                <p data-slot="page-header-meta" className="font-dotmatrix text-xs text-muted-foreground">
                  {meta}
                </p>
              ) : null}
            </div>
            {actions ? (
              <div
                data-slot="page-header-actions"
                className="s02-pop-in flex shrink-0 flex-wrap items-center gap-2"
              >
                {actions}
              </div>
            ) : null}
          </div>
        ) : meta ? (
          <p data-slot="page-header-meta" className="font-dotmatrix text-xs text-muted-foreground">
            {meta}
          </p>
        ) : null}
      </div>
      {children ? (
        <div data-slot="page-header-content" className="mt-5 w-full">
          {children}
        </div>
      ) : null}
    </header>
  )
}

export { PageHeader }
