import * as React from "react"

import { cn } from "@kumi/utils"

interface RailItem {
  id: string
  label: string
  icon: React.ReactNode
}

function NavigationRail({
  items,
  value,
  defaultValue,
  onChange,
  className,
  showLabels = false,
}: {
  items: RailItem[]
  value?: string
  defaultValue?: string
  onChange?: (id: string) => void
  className?: string
  showLabels?: boolean
}) {
  const [internal, setInternal] = React.useState(defaultValue ?? items[0]?.id ?? "")
  const current = value ?? internal

  function select(id: string) {
    if (value === undefined) setInternal(id)
    onChange?.(id)
  }

  return (
    <nav
      data-slot="navigation-rail"
      aria-label="Primary"
      className={cn("flex w-fit flex-col items-center gap-1 p-2", className)}
    >
      {items.map((item) => {
        const active = item.id === current
        return (
          <button
            key={item.id}
            type="button"
            aria-label={item.label}
            aria-current={active ? "page" : undefined}
            title={item.label}
            onClick={() => select(item.id)}
            className={cn(
              "group relative inline-flex touch-manipulation items-center justify-center gap-1 rounded-xl outline-none transition-[background-color,color,transform] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] active:scale-[0.98] focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:active:scale-100 [&_svg]:size-5 [&_svg]:shrink-0",
              showLabels ? "h-14 w-16 flex-col text-[0.65rem]" : "size-11",
              active
                ? "bg-muted font-normal text-foreground"
                : "font-normal text-muted-foreground hover:bg-muted/60 hover:text-foreground",
            )}
          >
            <span
              aria-hidden
              className={cn(
                "absolute top-1/2 left-[-0.5rem] h-5 w-0.5 origin-center -translate-y-1/2 rounded-full bg-brand transition-[transform,opacity] duration-[var(--duration-layout)] ease-[var(--ease-smooth)]",
                active
                  ? "scale-y-100 opacity-100"
                  : "scale-y-0 opacity-0 group-hover:scale-y-50 group-hover:opacity-40 group-focus-visible:scale-y-50 group-focus-visible:opacity-40"
              )}
            />
            <span
              className={cn(
                "inline-flex shrink-0 transition-transform duration-[var(--duration-micro)] ease-[var(--ease-snappy)] group-hover:scale-110 group-focus-visible:scale-110",
                active && "scale-110"
              )}
            >
              {item.icon}
            </span>
            {showLabels ? (
              <span
                className={cn(
                  "transition-[opacity,transform] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] group-hover:-translate-y-px group-hover:opacity-100 group-focus-visible:-translate-y-px group-focus-visible:opacity-100",
                  active ? "opacity-100" : "opacity-60"
                )}
              >
                {item.label}
              </span>
            ) : null}
          </button>
        )
      })}
    </nav>
  )
}

export { NavigationRail }
export type { RailItem }
