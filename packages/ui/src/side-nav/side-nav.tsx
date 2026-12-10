import { cn } from "@kumi/utils"

import type {
  SideNavItemProps,
  SideNavProps,
  SideNavSectionProps,
} from "./side-nav.types"
import {
  sideNavItemVariants,
  sideNavSectionLabelVariants,
  sideNavVariants,
} from "./side-nav.variants"

/* Side navigation — a vertical shell for app layouts: header slot, a
   scrollable item list, and a footer slot. `collapsed` shrinks it to an
   icon rail (labels hide, items center); width tweens with an eased curve
   and collapses under reduced motion. */

function SideNav({
  header,
  footer,
  collapsed = false,
  children,
  className,
  variant = "default",
  size = "md",
  "aria-label": ariaLabel,
  ...props
}: SideNavProps) {
  return (
    <nav
      data-slot="side-nav"
      data-collapsed={collapsed || undefined}
      aria-label={ariaLabel ?? "Side"}
      className={cn(
        sideNavVariants({ variant, size }),
        collapsed && "w-16",
        collapsed &&
          "[&_[data-slot=side-nav-item]]:justify-center [&_[data-slot=side-nav-item-label]]:hidden [&_[data-slot=side-nav-section-label]]:hidden",
        className,
      )}
      {...props}
    >
      {header ? (
        <div
          data-slot="side-nav-header"
          className="flex h-12 shrink-0 items-center gap-2 px-3"
        >
          {header}
        </div>
      ) : null}
      <div className="flex min-w-0 flex-1 flex-col gap-1 overflow-y-auto px-2 pb-2">
        {children}
      </div>
      {footer ? (
        <div
          data-slot="side-nav-footer"
          className="shrink-0 border-t border-border/35 px-2 py-2"
        >
          {footer}
        </div>
      ) : null}
    </nav>
  )
}

function SideNavItem({
  active = false,
  icon,
  className,
  children,
  ...props
}: SideNavItemProps) {
  return (
    <a
      data-slot="side-nav-item"
      data-active={active || undefined}
      aria-current={active ? "page" : undefined}
      className={cn(sideNavItemVariants({ active }), className)}
      {...props}
    >
      {icon ? (
        <span aria-hidden="true" className="inline-flex shrink-0 items-center">
          {icon}
        </span>
      ) : null}
      <span data-slot="side-nav-item-label" className="truncate">
        {children}
      </span>
    </a>
  )
}

function SideNavSection({
  label,
  className,
  children,
  ...props
}: SideNavSectionProps) {
  return (
    <div data-slot="side-nav-section" className={cn("flex flex-col gap-1", className)} {...props}>
      {label ? (
        <p
          data-slot="side-nav-section-label"
          className={cn(sideNavSectionLabelVariants())}
        >
          {label}
        </p>
      ) : null}
      {children}
    </div>
  )
}

export { SideNav, SideNavItem, SideNavSection }
