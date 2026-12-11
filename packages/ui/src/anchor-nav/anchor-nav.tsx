import * as React from "react"

import { cn } from "@kumi/utils"

import { anchorNavVariants, type AnchorNavVariantProps } from "./anchor-nav.variants"
import type { AnchorNavProps } from "./anchor-nav.types"

function AnchorNav({
  items,
  activeId,
  defaultActiveId,
  sticky = false,
  showHash = true,
  onSelect,
  className,
  variant,
  size,
  ...props
}: AnchorNavProps & AnchorNavVariantProps) {
  const [internal, setInternal] = React.useState<string | undefined>(() => defaultActiveId ?? items[0]?.id)
  const current = activeId ?? internal

  return (
    <nav
      data-slot="anchor-nav"
      aria-label={props["aria-label"] ?? "Anchors"}
      className={cn(anchorNavVariants({ variant, size }), sticky && "sticky top-0 z-10 bg-background", className)}
      {...props}
    >
      <ul className="flex items-center gap-1 overscroll-x-contain">
        {items.map((item) => {
          const active = item.id === current
          return (
            <li key={item.id} className="flex shrink-0">
              <a
                href={item.href ?? `#${item.id}`}
                aria-current={active ? "location" : undefined}
                data-active={active || undefined}
                className={cn(
                  "inline-flex min-h-8 items-center gap-1 rounded-lg px-2.5 py-1.5 font-normal whitespace-nowrap transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none pointer-coarse:min-h-11 hover:bg-accent/80 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none",
                  active ? "bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground active:bg-primary/80" : "text-muted-foreground active:bg-accent active:text-foreground",
                )}
                onClick={() => {
                  setInternal(item.id)
                  onSelect?.(item)
                }}
              >
                {showHash ? <span aria-hidden="true" className="font-dotmatrix text-xs opacity-70">#</span> : null}
                <span className="truncate">{item.label}</span>
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export { AnchorNav }
