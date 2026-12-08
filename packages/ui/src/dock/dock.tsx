import * as React from "react"

import { cn } from "@kumi/utils"

interface DockItem {
  id: string
  label: string
  icon: React.ReactNode
}

function Dock({
  items,
  onSelect,
  className,
}: {
  items: DockItem[]
  onSelect?: (id: string) => void
  className?: string
}) {
  const [hovered, setHovered] = React.useState<number | null>(null)

  function scaleFor(index: number) {
    if (hovered === null) return 1
    const distance = Math.abs(index - hovered)
    if (distance === 0) return 1.35
    if (distance === 1) return 1.15
    return 1
  }

  return (
    <div
      data-slot="dock"
      role="toolbar"
      aria-label="Dock"
      onMouseLeave={() => setHovered(null)}
      className={cn(
        "flex w-fit items-end gap-2 rounded-2xl bg-card px-3 py-2.5 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      {items.map((item, index) => (
        <span key={item.id} className="group/dock-item relative flex">
          <button
            type="button"
            aria-label={item.label}
            onMouseEnter={() => setHovered(index)}
            onFocus={() => setHovered(index)}
            onClick={() => onSelect?.(item.id)}
            className="flex size-11 items-center justify-center rounded-xl bg-muted text-foreground outline-none transition-transform duration-300 ease-[var(--ease-spring)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 [&_svg]:size-5"
            style={{ transform: `scale(${scaleFor(index)})` }}
          >
            {item.icon}
          </button>
          <span
            aria-hidden
            className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2"
          >
            <span className="block font-dotmatrix text-xs whitespace-nowrap text-primary-foreground bg-primary rounded-md px-2 py-1 shadow-[var(--shadow-surface)] opacity-0 transition-opacity duration-[var(--duration-micro)] ease-[var(--ease-snappy)] group-hover/dock-item:opacity-100 group-hover/dock-item:s02-pop-in group-focus-within/dock-item:opacity-100 group-focus-within/dock-item:s02-pop-in">
              {item.label}
            </span>
          </span>
        </span>
      ))}
    </div>
  )
}

export { Dock }
export type { DockItem }
