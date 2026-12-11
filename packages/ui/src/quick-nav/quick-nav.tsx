import * as React from "react"

import { cn } from "@kumi/utils"

import { Kbd } from "../kbd/kbd"
import { quickNavVariants, type QuickNavVariantProps } from "./quick-nav.variants"
import type { QuickNavProps } from "./quick-nav.types"

function QuickNav({
  items,
  activeId,
  defaultActiveId,
  onNavigate,
  className,
  variant,
  size,
  ...props
}: QuickNavProps & QuickNavVariantProps) {
  const [internal, setInternal] = React.useState<string | undefined>(() => defaultActiveId ?? items[0]?.id)
  const current = activeId ?? internal

  return (
    <nav
      data-slot="quick-nav"
      aria-label={props["aria-label"] ?? "Quick links"}
      className={cn(quickNavVariants({ variant, size }), className)}
      {...props}
    >
      <ul className="flex max-w-full flex-wrap items-center gap-1.5">
        {items.map((item) => {
          const active = item.id === current
          return (
            <li key={item.id} className="flex">
              <a
                href={item.href ?? `#${item.id}`}
                aria-current={active ? "page" : undefined}
                aria-disabled={item.disabled || undefined}
                tabIndex={item.disabled ? -1 : undefined}
                data-active={active || undefined}
                className={cn(
                  "inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-border/35 bg-card px-2.5 py-1.5 font-normal transition-[background-color,color,border-color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-accent/80 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none sm:min-h-9",
                  active
                    ? "border-foreground/60 bg-accent text-foreground"
                    : "text-muted-foreground",
                  item.disabled && "pointer-events-none opacity-50",
                )}
                onClick={(event) => {
                  if (item.disabled) { event.preventDefault(); return }
                  setInternal(item.id)
                  onNavigate?.(item)
                }}
              >
                {item.icon}
                {active ? (
                  <span
                    aria-hidden
                    className="size-1.5 shrink-0 rounded-full bg-brand transition-opacity duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                  />
                ) : null}
                <span className="truncate">{item.label}</span>
                {item.shortcut ? <Kbd>{item.shortcut}</Kbd> : null}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export { QuickNav }
