import { cn } from "@kumi/utils"

import type { LayoutFooterProps } from "./layout-footer.types"
import {
  layoutFooterVariants,
  type LayoutFooterVariantProps,
} from "./layout-footer.variants"

function LayoutFooter({
  meta,
  actions,
  variant,
  size,
  className,
  children,
  ...props
}: LayoutFooterProps & LayoutFooterVariantProps) {
  return (
    <footer
      data-slot="layout-footer"
      className={cn(layoutFooterVariants({ variant, size }), className)}
      {...props}
    >
      <div data-slot="layout-footer-content" className="flex min-w-0 flex-1 items-center gap-3">
        <span className="min-w-0 truncate text-sm font-normal text-muted-foreground">
          {children}
        </span>
        {meta ? (
          <span
            data-slot="layout-footer-meta"
            className="shrink-0 font-dotmatrix text-[0.65rem] tracking-wider text-muted-foreground tabular-nums uppercase transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
          >
            {meta}
          </span>
        ) : null}
      </div>
      {actions ? (
        <div
          data-slot="layout-footer-actions"
          className="flex shrink-0 items-center gap-2 [&_[data-slot=button]]:min-h-11 sm:[&_[data-slot=button]]:min-h-0"
        >
          {actions}
        </div>
      ) : null}
    </footer>
  )
}

export { LayoutFooter }
