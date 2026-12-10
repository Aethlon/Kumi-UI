import * as React from "react"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { pageNavVariants, type PageNavVariantProps } from "./page-nav.variants"
import type { PageNavProps } from "./page-nav.types"

const linkClass = "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-normal transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-accent/80 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"

function PageNav({
  items,
  activeId,
  defaultActiveId,
  orientation = "horizontal",
  onNavigate,
  className,
  variant,
  size,
  ...props
}: PageNavProps & PageNavVariantProps) {
  const [internal, setInternal] = React.useState<string | undefined>(
    () => defaultActiveId ?? items.find((item) => !item.disabled)?.id,
  )
  const current = activeId ?? internal

  return (
    <nav
      data-slot="page-nav"
      aria-label={props["aria-label"] ?? "Pages"}
      className={cn(pageNavVariants({ variant, size }), orientation === "vertical" && "items-stretch", className)}
      {...props}
    >
      <ul className={cn("flex max-w-full flex-wrap items-center gap-1", orientation === "vertical" && "flex-col flex-nowrap items-stretch justify-center")}>
        {items.map((item) => {
          const active = item.id === current
          return (
            <li key={item.id} className="flex">
              <a
                href={item.href ?? `#${item.id}`}
                data-active={active || undefined}
                aria-current={active ? "page" : undefined}
                aria-disabled={item.disabled || undefined}
                tabIndex={item.disabled ? -1 : undefined}
                className={cn(linkClass, active ? "bg-accent text-foreground" : "text-muted-foreground", item.disabled && "pointer-events-none opacity-50")}
                onClick={(event) => {
                  if (item.disabled) { event.preventDefault(); return }
                  setInternal(item.id)
                  onNavigate?.(item, event)
                }}
              >
                {item.icon}
                <span className="truncate">{item.label}</span>
                {item.badge ? <Badge variant="secondary">{item.badge}</Badge> : null}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export { PageNav }
