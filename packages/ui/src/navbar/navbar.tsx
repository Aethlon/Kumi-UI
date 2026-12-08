import * as React from "react"

import { cn } from "@kumi/utils"

interface NavLink {
  label: string
  href?: string
  active?: boolean
}

function Navbar({
  brand,
  links = [],
  actions,
  className,
}: {
  brand?: React.ReactNode
  links?: NavLink[]
  actions?: React.ReactNode
  className?: string
}) {
  return (
    <header
      data-slot="navbar"
      className={cn("flex h-14 w-full items-center gap-4 px-4 sm:px-6", className)}
    >
      {brand}
      <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href ?? "#"}
            aria-current={link.active ? "page" : undefined}
            className={cn(
              "rounded-lg px-2.5 py-1.5 text-sm outline-none transition-colors duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50",
              link.active
                ? "bg-muted font-normal text-foreground"
                : "font-normal text-muted-foreground hover:bg-muted/60 hover:text-foreground",
            )}
          >
            {link.label}
          </a>
        ))}
      </nav>
      {actions ? <div className="ml-auto flex items-center gap-1.5">{actions}</div> : null}
    </header>
  )
}

export { Navbar }
export type { NavLink }
