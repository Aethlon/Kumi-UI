import { cn } from "@kumi/utils"

import type { FrameHeaderProps } from "./frame-header.types"
import { frameHeaderVariants, type FrameHeaderVariantProps } from "./frame-header.variants"

function FrameHeader({
  title,
  description,
  meta,
  actions,
  variant,
  size,
  className,
  children,
  ...props
}: FrameHeaderProps & FrameHeaderVariantProps) {
  return (
    <header
      data-slot="frame-header"
      data-variant={variant ?? "default"}
      data-size={size ?? "default"}
      className={cn(frameHeaderVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <div className="flex min-w-0 flex-col gap-0.5">
          {title ? (
            <span
              data-slot="frame-header-title"
              className="truncate text-sm font-normal text-foreground"
            >
              {title}
            </span>
          ) : null}
          {description ? (
            <span
              data-slot="frame-header-description"
              className="truncate text-xs font-normal text-muted-foreground"
            >
              {description}
            </span>
          ) : null}
          {children}
        </div>
        {meta ? (
          <span
            key={meta}
            data-slot="frame-header-meta"
            className="shrink-0 font-dotmatrix text-[0.65rem] tracking-wider text-muted-foreground uppercase motion-safe:[animation:s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
          >
            {meta}
          </span>
        ) : null}
      </div>
      {actions ? (
        <div data-slot="frame-header-actions" className="flex shrink-0 items-center gap-2">
          {actions}
        </div>
      ) : null}
    </header>
  )
}

export { FrameHeader }
