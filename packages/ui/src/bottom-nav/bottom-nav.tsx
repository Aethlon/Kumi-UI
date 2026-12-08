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
        "flex w-fit items-center gap-1 rounded-full bg-card p-1.5 shadow-[var(--shadow-card)]",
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
            className={cn(
              "inline-flex min-w-16 flex-col items-center justify-center gap-1 rounded-full px-3 py-1.5 text-[0.65rem] outline-none transition-colors duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 [&_svg]:size-5 [&_svg]:shrink-0",
              active
                ? "bg-muted font-normal text-foreground"
                : "font-normal text-muted-foreground hover:text-foreground",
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
