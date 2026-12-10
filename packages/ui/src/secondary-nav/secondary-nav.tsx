import { cn } from "@kumi/utils"

import type {
  SecondaryNavItemProps,
  SecondaryNavProps,
} from "./secondary-nav.types"
import {
  secondaryNavInnerVariants,
  secondaryNavItemVariants,
  secondaryNavVariants,
} from "./secondary-nav.variants"

/* Secondary navigation — a taller underline link row for section-level
   routes, with a trailing slot for meta or actions. The link list scrolls
   inside its own box at 390px while the trailing slot stays pinned. */

function SecondaryNav({
  end,
  children,
  className,
  variant = "default",
  size = "md",
  "aria-label": ariaLabel,
  ...props
}: SecondaryNavProps) {
  return (
    <nav
      data-slot="secondary-nav"
      aria-label={ariaLabel ?? "Secondary"}
      className={cn(secondaryNavVariants({ variant, size }), className)}
      {...props}
    >
      <div
        data-slot="secondary-nav-inner"
        className={cn(secondaryNavInnerVariants({ size }))}
      >
        <div
          data-slot="secondary-nav-list"
          className="flex min-w-0 flex-1 items-stretch gap-1 overflow-x-auto"
        >
          {children}
        </div>
        {end ? (
          <div className="flex shrink-0 items-center gap-2">{end}</div>
        ) : null}
      </div>
    </nav>
  )
}

function SecondaryNavItem({
  active = false,
  size,
  className,
  ...props
}: SecondaryNavItemProps) {
  return (
    <a
      data-slot="secondary-nav-item"
      data-active={active || undefined}
      aria-current={active ? "page" : undefined}
      className={cn(secondaryNavItemVariants({ active, size }), className)}
      {...props}
    />
  )
}

export { SecondaryNav, SecondaryNavItem }
