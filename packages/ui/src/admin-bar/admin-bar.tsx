import { cn } from "@kumi/utils"

import type { AdminBarItemProps, AdminBarProps } from "./admin-bar.types"
import {
  adminBarInnerVariants,
  adminBarItemVariants,
  adminBarVariants,
} from "./admin-bar.variants"

/* Admin bar — a tonal strip that announces "you are in the admin console":
   inverted matte by default, brand for live consoles, muted when quiet.
   Items dim to 80% opacity and brighten on hover/focus on every tone. */

function AdminBar({
  start,
  end,
  children,
  className,
  variant = "default",
  size = "md",
  "aria-label": ariaLabel,
  ...props
}: AdminBarProps) {
  return (
    <div
      data-slot="admin-bar"
      role="region"
      aria-label={ariaLabel ?? "Admin"}
      className={cn(adminBarVariants({ variant, size }), className)}
      {...props}
    >
      <div className={cn(adminBarInnerVariants({ size }))}>
        <div className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto">
          {start ?? children}
        </div>
        {end ? (
          <div className="flex shrink-0 items-center gap-1">{end}</div>
        ) : null}
      </div>
    </div>
  )
}

function AdminBarItem({
  active = false,
  className,
  ...props
}: AdminBarItemProps) {
  return (
    <a
      data-slot="admin-bar-item"
      data-active={active || undefined}
      aria-current={active ? "page" : undefined}
      className={cn(adminBarItemVariants({ active }), className)}
      {...props}
    />
  )
}

export { AdminBar, AdminBarItem }
