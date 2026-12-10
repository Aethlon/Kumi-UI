import { cn } from "@kumi/utils"

import { surfaceWellVariants, type SurfaceWellVariantProps } from "./surface-well.variants"
import type { SurfaceWellProps } from "./surface-well.types"

function SurfaceWell({
  label,
  meta,
  icon,
  footer,
  active = false,
  variant,
  size,
  className,
  children,
  ...props
}: SurfaceWellProps & SurfaceWellVariantProps) {
  const showHeader = Boolean(label || meta || icon)

  return (
    <div
      data-slot="surface-well"
      data-variant={variant ?? "default"}
      data-active={active || undefined}
      className={cn(
        surfaceWellVariants({ variant, size }),
        active && "border-brand/60 bg-accent ring-1 ring-brand/25",
        className,
      )}
      {...props}
    >
      {showHeader ? (
        <div className="s02-list-in flex min-w-0 items-center gap-2.5">
          {icon ? (
            <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-md border border-border/35 bg-card text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none">
              {icon}
            </span>
          ) : null}
          {label ? (
            <span className="truncate text-sm font-normal text-foreground">{label}</span>
          ) : null}
          {meta ? (
            <span className="ml-auto shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
              {meta}
            </span>
          ) : null}
        </div>
      ) : null}
      {children ? (
        <div data-slot="surface-well-body" className={cn(showHeader && "mt-3")}>
          {children}
        </div>
      ) : null}
      {footer ? <div className="mt-3">{footer}</div> : null}
    </div>
  )
}

export { SurfaceWell }
