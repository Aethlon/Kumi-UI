import { ArrowUpRightIcon as ArrowUpRight } from "@kumi/icons"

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
      <span
        aria-hidden="true"
        data-slot="nav-link-indicator"
        className={cn(
          "absolute inset-x-2 bottom-0 h-0.5 origin-center rounded-full bg-brand transition-[transform,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
          isActive ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0",
        )}
      />
      {icon}
      {children}
      {external ? (
        <ArrowUpRight
          size={12}
          weight="light"
          aria-hidden="true"
          className="transition-transform duration-200 ease-[var(--ease-snappy)] group-hover/nav-link:-translate-y-px group-hover/nav-link:translate-x-px group-focus-visible/nav-link:-translate-y-px group-focus-visible/nav-link:translate-x-px motion-reduce:transition-none"
        />
      ) : null}
    </a>
  )
}

export { NavLink }
