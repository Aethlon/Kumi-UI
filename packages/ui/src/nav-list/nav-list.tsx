import { cn } from "@kumi/utils"

import type { NavListProps } from "./nav-list.types"
import { navListVariants, type NavListVariantProps } from "./nav-list.variants"

function NavList({
  orientation,
  size,
  label,
  className,
  children,
  ...props
}: NavListProps & NavListVariantProps) {
  return (
    <ul
      data-slot="nav-list"
      data-orientation={orientation ?? "vertical"}
      aria-label={label}
      className={cn(navListVariants({ orientation, size }), className)}
      {...props}
    >
      {children}
    </ul>
  )
}

export { NavList }
