import * as React from "react"

import { cn } from "@kumi/utils"

import { tocNavVariants, type TocNavVariantProps } from "./toc-nav.variants"
import type { TocNavProps } from "./toc-nav.types"

const INDENT = { 1: "pl-2.5", 2: "pl-6", 3: "pl-9" } as const

function TocNav({
  items,
  activeId,
  defaultActiveId,
  title = "On this page",
  showIndex = true,
  onSelect,
  className,
  variant,
  size,
  ...props
}: TocNavProps & TocNavVariantProps) {
  const [internal, setInternal] = React.useState<string | undefined>(() => defaultActiveId ?? items[0]?.id)
  const current = activeId ?? internal

  return (
    <nav
      data-slot="toc-nav"
      aria-label={props["aria-label"] ?? "Table of contents"}
      className={cn(tocNavVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-3 px-2.5">
        <p className="text-sm font-semibold text-foreground">{title}</p>
        <span className="font-dotmatrix text-xs text-muted-foreground">
          {String(items.length).padStart(2, "0")}
        </span>
      </div>
      <ol className="flex flex-col">
        {items.map((item, index) => {
          const active = item.id === current
          const level = item.level ?? 1
          return (
            <li key={item.id} className="relative flex">
              <span
                aria-hidden="true"
                data-slot="toc-nav-indicator"
                className={cn(
                  "absolute inset-y-1 left-0 w-0.5 origin-center rounded-full bg-brand transition-[opacity,transform] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                  active ? "scale-y-100 opacity-100" : "scale-y-50 opacity-0",
                )}
              />
              <a
                href={item.href ?? `#${item.id}`}
                aria-current={active ? "location" : undefined}
                data-active={active || undefined}
                className={cn(
                  "inline-flex min-w-0 flex-1 items-center gap-2 rounded-lg py-1.5 pr-2.5 font-normal pointer-coarse:min-h-11 transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-accent/80 hover:text-foreground focus-visible:bg-accent/80 focus-visible:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.99] active:bg-accent motion-reduce:transition-none motion-reduce:active:scale-100",
                  INDENT[level],
                  active ? "text-foreground" : "text-muted-foreground",
                )}
                onClick={() => {
                  setInternal(item.id)
                  onSelect?.(item)
                }}
              >
                {showIndex ? (
                  <span className="font-dotmatrix text-xs text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                ) : null}
                <span className="truncate">{item.label}</span>
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export { TocNav }
