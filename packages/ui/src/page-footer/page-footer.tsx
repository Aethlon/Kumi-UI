import { cn } from "@kumi/utils"

import { Separator } from "../separator/separator"

import {
  pageFooterContentVariants,
  pageFooterVariants,
  type PageFooterContentVariantProps,
  type PageFooterVariantProps,
} from "./page-footer.variants"
import type { PageFooterProps } from "./page-footer.types"

function PageFooter({
  summary,
  meta,
  actions,
  align,
  surface,
  size,
  className,
  children,
  ...props
}: PageFooterProps & PageFooterVariantProps & PageFooterContentVariantProps) {
  const hasMainRow = Boolean(summary || meta || actions)

  return (
    <footer
      data-slot="page-footer"
      data-align={align ?? "between"}
      className={cn(pageFooterVariants({ surface, size }), className)}
      {...props}
    >
      <div className="grid w-full gap-4">
        {hasMainRow ? (
          <div data-slot="page-footer-row" className={pageFooterContentVariants({ align })}>
            <div className={cn("flex min-w-0 flex-col gap-1", align === "center" && "items-center")}>
              {summary ? (
                <p data-slot="page-footer-summary" className="text-sm font-normal text-foreground">
                  {summary}
                </p>
              ) : null}
              {meta ? (
                <p data-slot="page-footer-meta" className="font-dotmatrix text-xs text-muted-foreground">
                  {meta}
                </p>
              ) : null}
            </div>
            {actions ? (
              <div data-slot="page-footer-actions" className="flex flex-wrap items-center gap-2">
                {actions}
              </div>
            ) : null}
          </div>
        ) : null}
        {children ? (
          <>
            {hasMainRow ? <Separator data-slot="page-footer-separator" /> : null}
            <div
              data-slot="page-footer-content"
              className={cn(
                "s02-list-in flex w-full flex-wrap items-center gap-2",
                align === "center" ? "justify-center" : "justify-between",
              )}
            >
              {children}
            </div>
          </>
        ) : null}
      </div>
    </footer>
  )
}

export { PageFooter }
