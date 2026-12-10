import { cn } from "@kumi/utils"

import { Separator } from "../separator/separator"

import {
  sectionFooterContentVariants,
  sectionFooterVariants,
  type SectionFooterContentVariantProps,
  type SectionFooterVariantProps,
} from "./section-footer.variants"
import type { SectionFooterProps } from "./section-footer.types"

function SectionFooter({
  note,
  meta,
  actions,
  align,
  surface,
  size,
  className,
  children,
  ...props
}: SectionFooterProps & SectionFooterVariantProps & SectionFooterContentVariantProps) {
  const hasRow = Boolean(note || meta || actions)

  return (
    <footer
      data-slot="section-footer"
      data-align={align ?? "between"}
      className={cn(sectionFooterVariants({ surface, size }), className)}
      {...props}
    >
      <div className="grid w-full gap-3">
        {hasRow ? (
          <div data-slot="section-footer-row" className={sectionFooterContentVariants({ align })}>
            <div className={cn("flex min-w-0 flex-col gap-1", align === "center" && "items-center")}>
              {note ? (
                <p data-slot="section-footer-note" className="text-sm font-normal text-pretty text-foreground">
                  {note}
                </p>
              ) : null}
              {meta ? (
                <p data-slot="section-footer-meta" className="font-dotmatrix text-xs text-muted-foreground">
                  {meta}
                </p>
              ) : null}
            </div>
            {actions ? (
              <div data-slot="section-footer-actions" className="flex flex-wrap items-center gap-2">
                {actions}
              </div>
            ) : null}
          </div>
        ) : null}
        {children ? (
          <>
            {hasRow ? <Separator data-slot="section-footer-separator" /> : null}
            <div data-slot="section-footer-content" className="flex w-full flex-wrap items-center gap-x-4 gap-y-1">
              {children}
            </div>
          </>
        ) : null}
      </div>
    </footer>
  )
}

export { SectionFooter }
