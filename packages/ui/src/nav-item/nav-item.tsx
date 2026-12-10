import { ArrowUpRight } from "@phosphor-icons/react"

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
          className="shrink-0 text-muted-foreground"
        />
      ) : null}
      {trailing}
    </a>
  )
}

export { NavItem }
