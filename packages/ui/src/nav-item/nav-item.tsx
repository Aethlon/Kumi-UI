import { ArrowUpRightIcon as ArrowUpRight } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import type { NavItemProps } from "./nav-item.types"
import { navItemVariants, type NavItemVariantProps } from "./nav-item.variants"

function NavItem({
  href,
  active,
  variant,
  size,
  icon,
  description,
  badge,
  trailing,
  external,
  disabled,
  className,
  children,
  target,
  rel,
  tabIndex,
  onClick,
  "aria-current": ariaCurrent,
  ...props
}: NavItemProps & NavItemVariantProps) {
  const isActive = active === true
  const showExternalGlyph = external && trailing === undefined

  return (
    <a
      data-slot="nav-item"
      data-active={isActive || undefined}
      href={disabled ? undefined : href}
      aria-current={isActive ? (ariaCurrent ?? "page") : ariaCurrent}
      aria-disabled={disabled || undefined}
      tabIndex={disabled ? -1 : tabIndex}
      target={external && !target ? "_blank" : target}
      rel={external ? (rel ?? "noopener noreferrer") : rel}
      onClick={
        disabled
          ? (event) => {
              event.preventDefault()
            }
          : onClick
      }
      className={cn(
        navItemVariants({ variant, size, active }),
        disabled && "pointer-events-none opacity-50",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        data-slot="nav-item-indicator"
        className={cn(
          "absolute inset-y-1.5 left-0 w-0.5 origin-center rounded-full bg-brand transition-[transform,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
          isActive ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0",
        )}
      />
      {icon ? (
        <span aria-hidden="true" className="inline-flex shrink-0 items-center">
          {icon}
        </span>
      ) : null}
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="truncate">{children}</span>
        {description ? (
          <span className="truncate text-xs font-normal text-muted-foreground">
            {description}
          </span>
        ) : null}
      </span>
      {badge !== undefined && badge !== null ? (
        <Badge variant="secondary" className="shrink-0">
          {badge}
        </Badge>
      ) : null}
      {showExternalGlyph ? (
        <ArrowUpRight
          size={12}
          weight="light"
          aria-hidden="true"
          className="shrink-0 text-muted-foreground transition-transform duration-200 ease-[var(--ease-snappy)] group-hover/nav-item:-translate-y-px group-hover/nav-item:translate-x-px group-focus-visible/nav-item:-translate-y-px group-focus-visible/nav-item:translate-x-px motion-reduce:transition-none"
        />
      ) : null}
      {trailing}
    </a>
  )
}

export { NavItem }
