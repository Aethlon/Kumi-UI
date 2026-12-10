import { cn } from "@kumi/utils"

import type { LayoutHeaderProps } from "./layout-header.types"
import {
  layoutHeaderVariants,
  type LayoutHeaderVariantProps,
} from "./layout-header.variants"

function LayoutHeader({
  title,
  description,
  meta,
  actions,
  sticky = false,
  variant,
  size,
  className,
  children,
  ...props
}: LayoutHeaderProps & LayoutHeaderVariantProps) {
  return (
    <header
      data-slot="layout-header"
      data-sticky={sticky || undefined}
      className={cn(layoutHeaderVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <div className="flex min-w-0 flex-col gap-0.5">
          {title ? (
            <span
              data-slot="layout-header-title"
              className="truncate text-base font-normal tracking-tight text-foreground"
            >
              {title}
            </span>
          ) : null}
          {description ? (
            <span
              data-slot="layout-header-description"
              className="truncate text-sm font-normal text-muted-foreground"
            >
              {description}
            </span>
          ) : null}
          {children}
        </div>
        {meta ? (
          <span
            data-slot="layout-header-meta"
            className="shrink-0 font-dotmatrix text-[0.65rem] tracking-wider text-muted-foreground tabular-nums uppercase transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
          >
            {meta}
          </span>
        ) : null}
      </div>
      {actions ? (
        <div
          data-slot="layout-header-actions"
          className="flex shrink-0 items-center gap-2 [&_[data-slot=button]]:min-h-11 sm:[&_[data-slot=button]]:min-h-0"
        >
          {actions}
        </div>
      ) : null}
    </header>
  )
}

export { LayoutHeader }
