import { ArrowUpRight } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import type { NavLinkProps } from "./nav-link.types"
import { navLinkVariants, type NavLinkVariantProps } from "./nav-link.variants"

function NavLink({
  href,
  active,
  variant,
  size,
  icon,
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
}: NavLinkProps & NavLinkVariantProps) {
  const isActive = active === true

  return (
    <a
      data-slot="nav-link"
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
        navLinkVariants({ variant, size, active }),
        disabled && "pointer-events-none opacity-50",
        className,
      )}
      {...props}
    >
      {icon}
      {children}
      {external ? (
        <ArrowUpRight size={12} weight="light" aria-hidden="true" />
      ) : null}
    </a>
  )
}

export { NavLink }
