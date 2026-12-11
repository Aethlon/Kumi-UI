import { HashIcon as Hash } from "@kumi/icons"
import { cn } from "@kumi/utils"

import {
  sectionBlockHeaderVariants,
  sectionBlockVariants,
  type SectionBlockVariantProps,
} from "./section-block.variants"
import type { SectionBlockProps } from "./section-block.types"

function SectionBlock({
  eyebrow,
  heading,
  description,
  actions,
  sectionId,
  align = "start",
  surface = "default",
  className,
  children,
  ...props
}: SectionBlockProps & SectionBlockVariantProps) {
  const hasEyebrowRow = Boolean(eyebrow || sectionId)
  const hasHeader = Boolean(hasEyebrowRow || heading || description || actions)

  return (
    <section
      data-slot="section-block"
      data-align={align}
      data-surface={surface}
      className={cn(sectionBlockVariants({ surface }), className)}
      {...props}
    >
      {hasHeader ? (
        <div data-slot="section-block-header" className={sectionBlockHeaderVariants({ align })}>
          {hasEyebrowRow ? (
            <div
              className={cn(
                "flex w-full flex-wrap items-center gap-x-3 gap-y-1",
                align === "center" ? "justify-center" : "justify-between",
              )}
            >
              {eyebrow ? (
                <span className="font-dotmatrix text-xs tracking-wider text-brand uppercase">
                  {eyebrow}
                </span>
              ) : null}
              {sectionId ? (
                <span className="inline-flex items-center gap-1 font-dotmatrix text-xs text-muted-foreground">
                  <Hash size={12} weight="light" aria-hidden />
                  {sectionId}
                </span>
              ) : null}
            </div>
          ) : null}
          {heading ? (
            <h2
              data-slot="section-block-heading"
              className="max-w-2xl text-2xl font-semibold tracking-tight text-balance text-foreground sm:text-3xl"
            >
              {heading}
            </h2>
          ) : null}
          {description ? (
            <p
              data-slot="section-block-description"
              className="max-w-2xl text-base font-normal text-muted-foreground"
            >
              {description}
            </p>
          ) : null}
          {actions ? (
            <div data-slot="section-block-actions" className="flex flex-wrap items-center gap-2">
              {actions}
            </div>
          ) : null}
        </div>
      ) : null}
      {children ? (
        <div data-slot="section-block-content" className={cn("w-full min-w-0", hasHeader && "mt-8")}>
          {children}
        </div>
      ) : null}
    </section>
  )
}

export { SectionBlock }
