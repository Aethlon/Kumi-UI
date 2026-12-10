import { cn } from "@kumi/utils"

import type { FrameFooterProps } from "./frame-footer.types"
import { frameFooterVariants, type FrameFooterVariantProps } from "./frame-footer.variants"

function FrameFooter({
  meta,
  actions,
  variant,
  size,
  className,
  children,
  ...props
}: FrameFooterProps & FrameFooterVariantProps) {
  return (
    <footer
      data-slot="frame-footer"
      data-variant={variant ?? "default"}
      data-size={size ?? "default"}
      className={cn(frameFooterVariants({ variant, size }), className)}
      {...props}
    >
      <div data-slot="frame-footer-content" className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
        {children}
        {meta ? (
          <span
            key={meta}
            data-slot="frame-footer-meta"
            className="font-dotmatrix text-[0.65rem] tracking-wider text-muted-foreground uppercase motion-safe:[animation:s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
          >
            {meta}
          </span>
        ) : null}
      </div>
      {actions ? (
        <div data-slot="frame-footer-actions" className="flex shrink-0 items-center gap-2">
          {actions}
        </div>
      ) : null}
    </footer>
  )
}

export { FrameFooter }
