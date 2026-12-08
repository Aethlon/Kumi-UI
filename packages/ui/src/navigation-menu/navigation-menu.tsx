import * as React from "react"

import { ChevronDownIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

interface NavigationMenuLink {
  label: string
  description?: string
  href?: string
}

interface NavigationMenuItem {
  label: string
  links: NavigationMenuLink[]
}

function NavigationMenu({
  items,
  className,
}: {
  items: NavigationMenuItem[]
  className?: string
}) {
  const [openIndex, setOpenIndex] = React.useState<number | null>(null)
  const open = openIndex !== null ? items[openIndex] : undefined

  return (
    <nav
      data-slot="navigation-menu"
      aria-label="Site"
      className={cn("relative flex w-fit items-center gap-1", className)}
      onMouseLeave={() => setOpenIndex(null)}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpenIndex(null)
      }}
    >
      {items.map((item, index) => (
        <button
          key={item.label}
          type="button"
          aria-expanded={openIndex === index}
          aria-haspopup="true"
          onMouseEnter={() => setOpenIndex(index)}
          onFocus={() => setOpenIndex(index)}
          onClick={() => setOpenIndex((current) => (current === index ? null : index))}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm outline-none transition-colors duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50",
            openIndex === index
              ? "bg-muted font-normal text-foreground"
              : "font-normal text-muted-foreground hover:text-foreground",
          )}
        >
          {item.label}
          <ChevronDownIcon
            className={cn(
              "size-3.5 transition-transform duration-300 ease-[var(--ease-smooth)]",
              openIndex === index && "rotate-180",
            )}
          />
        </button>
      ))}
      {open ? (
        <div
          className="s02-pop-in absolute top-full left-0 z-50 mt-2 w-[30rem] max-w-[90vw] rounded-2xl bg-popover p-2 shadow-[var(--shadow-modal)]"
          onMouseEnter={() => setOpenIndex(items.indexOf(open))}
        >
          <div className="grid grid-cols-2 gap-1">
            {open.links.map((link) => (
              <a
                key={link.label}
                href={link.href ?? "#"}
                className="flex flex-col gap-0.5 rounded-xl px-3 py-2.5 outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <span className="text-sm font-normal text-foreground">{link.label}</span>
                {link.description ? (
                  <span className="text-xs font-normal text-muted-foreground">{link.description}</span>
                ) : null}
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </nav>
  )
}

export { NavigationMenu }
export type { NavigationMenuItem, NavigationMenuLink }
