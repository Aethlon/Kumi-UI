import { cn } from "@kumi/utils"

import { Separator } from "../separator/separator"
import type { NavPanelProps } from "./nav-panel.types"
import { navPanelVariants, type NavPanelVariantProps } from "./nav-panel.variants"

function NavPanel({
  variant,
  size,
  title,
  description,
  actions,
  footer,
  className,
  children,
  ...props
}: NavPanelProps & NavPanelVariantProps) {
  const hasHeader = title !== undefined || description !== undefined || actions !== undefined

  return (
    <div
      data-slot="nav-panel"
      data-variant={variant ?? "default"}
      data-size={size ?? "md"}
      className={cn(navPanelVariants({ variant, size }), className)}
      {...props}
    >
      {hasHeader ? (
        <div className="mb-2 flex items-start justify-between gap-3">
          <div className="min-w-0">
            {title ? (
              <p className="truncate text-sm font-normal text-foreground">{title}</p>
            ) : null}
            {description ? (
              <p className="truncate text-xs font-normal text-muted-foreground">
                {description}
              </p>
            ) : null}
          </div>
          {actions ? <div className="flex shrink-0 items-center gap-2">{actions}</div> : null}
        </div>
      ) : null}
      {children}
      {footer ? (
        <div className="mt-3">
          <Separator className="mb-3 bg-border/35" />
          {footer}
        </div>
      ) : null}
    </div>
  )
}

export { NavPanel }
