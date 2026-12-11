import * as React from "react"

import { cn } from "@kumi/utils"
import type { RailItem } from "../navigation-rail/navigation-rail"

function BottomNav({
  items,
  value,
  defaultValue,
  onChange,
  className,
}: {
  items: RailItem[]
  value?: string
  defaultValue?: string
  onChange?: (id: string) => void
  className?: string
}) {
  const [internal, setInternal] = React.useState(defaultValue ?? items[0]?.id ?? "")
  const current = value ?? internal

  function select(id: string) {
    if (value === undefined) setInternal(id)
    onChange?.(id)
  }

  return (
    <nav
      data-slot="bottom-nav"
      aria-label="Primary"
      className={cn(
        "flex w-fit max-w-full items-center gap-1 overflow-x-auto overscroll-x-contain rounded-full bg-card p-1.5 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      {items.map((item) => {
        const active = item.id === current
        return (
          <button
            key={item.id}
            type="button"
            aria-label={item.label}
            aria-current={active ? "page" : undefined}
            onClick={() => select(item.id)}
            data-active={active || undefined}
            className={cn(
              "inline-flex min-h-11 min-w-16 shrink-0 flex-col items-center justify-center gap-1 rounded-full px-3 py-1.5 text-[0.65rem] outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] focus-visible:bg-accent/60 focus-visible:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.97] motion-reduce:transition-none [&_svg]:size-5 [&_svg]:shrink-0",
              active
                ? "bg-muted font-normal text-foreground active:bg-accent"
                : "font-normal text-muted-foreground hover:bg-muted/60 hover:text-foreground active:bg-accent active:text-foreground",
            )}
          >
            {item.icon}
            {item.label}
          </button>
        )
      })}
    </nav>
  )
}

export { BottomNav }
