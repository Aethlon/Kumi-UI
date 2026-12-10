import * as React from "react"

import { cn } from "@kumi/utils"

import { panelVariants, type PanelVariantProps } from "./panel.variants"
import type { PanelProps } from "./panel.types"

function Panel({
  title,
  description,
  meta,
  actions,
  footer,
  children,
  tone,
  padding,
  className,
  ...props
}: PanelProps & PanelVariantProps) {
  const titleId = React.useId()
  const hasHeader =
    title !== undefined || description !== undefined || actions !== undefined

  return (
    <section
      data-slot="panel"
      aria-labelledby={title !== undefined ? titleId : undefined}
      className={cn(panelVariants({ tone, padding }), "min-w-0 max-w-full", className)}
      {...props}
    >
      {hasHeader ? (
        <div
          data-slot="panel-header"
          className="flex flex-wrap items-start justify-between gap-3"
        >
          <div className="grid min-w-0 flex-1 gap-1">
            {title !== undefined ? (
              <h3
                id={titleId}
                className="text-base font-normal tracking-normal break-words text-foreground"
              >
                {title}
              </h3>
            ) : null}
            {description !== undefined ? (
              <p className="text-sm font-normal break-words text-muted-foreground">
                {description}
              </p>
            ) : null}
            {meta ? (
              <p className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
                {meta}
              </p>
            ) : null}
          </div>
          {actions !== undefined ? (
            <div
              data-slot="panel-actions"
              className="flex shrink-0 flex-wrap items-center gap-1.5"
            >
              {actions}
            </div>
          ) : null}
        </div>
      ) : null}
      {children !== undefined ? (
        <div
          data-slot="panel-body"
          className={cn("min-w-0 break-words", hasHeader && "mt-3")}
        >
          {children}
        </div>
      ) : null}
      {footer !== undefined ? (
        <div
          data-slot="panel-footer"
          className="mt-4 min-w-0 border-t border-border/25 pt-3"
        >
          {footer}
        </div>
      ) : null}
    </section>
  )
}

export { Panel }
