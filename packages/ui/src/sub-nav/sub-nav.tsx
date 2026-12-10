import { cn } from "@kumi/utils"

import type { SubNavItemProps, SubNavProps } from "./sub-nav.types"
import {
  subNavItemVariants,
  subNavListVariants,
  subNavVariants,
} from "./sub-nav.variants"

/* Sub navigation — a compact underline link row that sits directly under a
   page header. Links scroll inside the row at 390px; the active link paints
   a foreground underline over the hairline. */

function SubNav({
  children,
  className,
  variant = "default",
  size = "md",
  "aria-label": ariaLabel,
  ...props
}: SubNavProps) {
  return (
    <nav
      data-slot="sub-nav"
      aria-label={ariaLabel ?? "Sub navigation"}
      className={cn(subNavVariants({ variant, size }), className)}
      {...props}
    >
      <div
        data-slot="sub-nav-list"
        className={cn(subNavListVariants({ size }))}
      >
        {children}
      </div>
    </nav>
  )
}

function SubNavItem({
  active = false,
  size,
  className,
  ...props
}: SubNavItemProps) {
  return (
    <a
      data-slot="sub-nav-item"
      data-active={active || undefined}
      aria-current={active ? "page" : undefined}
      className={cn(subNavItemVariants({ active, size }), className)}
      {...props}
    />
  )
}

export { SubNav, SubNavItem }
