import { cn } from "@kumi/utils"

import type { LayoutPanelProps } from "./layout-panel.types"
import {
  layoutPanelBodyVariants,
  layoutPanelFooterVariants,
  layoutPanelHeaderVariants,
  layoutPanelVariants,
  type LayoutPanelSizeVariantProps,
  type LayoutPanelVariantProps,
} from "./layout-panel.variants"

function LayoutPanel({
  title,
  description,
  meta,
  actions,
  footer,
  footerMeta,
  variant,
  size,
  className,
  children,
  ...props
}: LayoutPanelProps & LayoutPanelVariantProps & LayoutPanelSizeVariantProps) {
  const hasHeader = Boolean(title || description || meta || actions)
  const hasFooter = Boolean(footer || footerMeta)

  return (
    <section
      data-slot="layout-panel"
      className={cn(layoutPanelVariants({ variant }), className)}
      {...props}
    >
      {hasHeader ? (
        <div
          data-slot="layout-panel-header"
          className={cn(layoutPanelHeaderVariants({ size }), "s02-pop-in")}
        >
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            {title ? (
              <span
                data-slot="layout-panel-title"
                className="truncate text-sm font-normal text-foreground"
              >
                {title}
              </span>
            ) : null}
            {description ? (
              <span
                data-slot="layout-panel-description"
                className="truncate text-xs font-normal text-muted-foreground"
              >
                {description}
              </span>
            ) : null}
          </div>
          {meta ? (
            <span
              data-slot="layout-panel-meta"
              className="shrink-0 font-dotmatrix text-[0.65rem] tracking-wider text-muted-foreground uppercase"
            >
              {meta}
            </span>
          ) : null}
          {actions ? (
            <div
              data-slot="layout-panel-actions"
              className="flex shrink-0 items-center gap-2 [&_[data-slot=button]]:min-h-11 sm:[&_[data-slot=button]]:min-h-7"
            >
              {actions}
            </div>
          ) : null}
        </div>
      ) : null}
      <div data-slot="layout-panel-body" className={layoutPanelBodyVariants({ size })}>
        {children}
      </div>
      {hasFooter ? (
        <div
          data-slot="layout-panel-footer"
          className={cn(layoutPanelFooterVariants({ size }), "s02-pop-in")}
        >
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <span className="min-w-0 truncate text-sm font-normal text-muted-foreground">
              {footer}
            </span>
            {footerMeta ? (
              <span
                data-slot="layout-panel-footer-meta"
                className="shrink-0 font-dotmatrix text-[0.65rem] tracking-wider text-muted-foreground uppercase"
              >
                {footerMeta}
              </span>
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  )
}

export { LayoutPanel }
