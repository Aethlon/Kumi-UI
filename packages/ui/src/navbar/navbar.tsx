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
      className={cn("flex h-14 w-full min-w-0 items-center gap-4 px-4 sm:px-6", className)}
    >
      {brand ? <div className="flex min-w-0 shrink-0 items-center">{brand}</div> : null}
      <nav
        aria-label="Primary"
        className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {links.map((link) => (
          <a
            key={link.label}
            data-active={link.active || undefined}
            href={link.href ?? "#"}
            aria-current={link.active ? "page" : undefined}
            className={cn(
              "relative inline-flex min-h-11 shrink-0 touch-manipulation items-center rounded-lg px-2.5 py-1.5 text-sm outline-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none sm:min-h-8",
              link.active
                ? "bg-muted font-normal text-foreground"
                : "font-normal text-muted-foreground hover:bg-muted/60 hover:text-foreground active:bg-accent",
            )}
          >
            {link.label}
            <span
              aria-hidden="true"
              data-slot="navbar-link-indicator"
              className={cn(
                "absolute inset-x-2 bottom-0.5 h-0.5 origin-center rounded-full bg-brand transition-[transform,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                link.active ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0",
              )}
            />
          </a>
        ))}
      </nav>
      {actions ? (
        <div className="ml-auto flex shrink-0 items-center gap-1.5">{actions}</div>
      ) : null}
    </header>
  )
}

export { Navbar }
export type { NavLink }
