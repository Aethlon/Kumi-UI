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
  selectedId: selectedIdProp,
  defaultSelectedId = null,
  className,
}: {
  items: DockItem[]
  onSelect?: (id: string) => void
  /** Controlled selected item id; the selected item carries `aria-current`. */
  selectedId?: string | null
  /** Uncontrolled initial selected item id. */
  defaultSelectedId?: string | null
  className?: string
}) {
  const [hovered, setHovered] = React.useState<number | null>(null)
  const [internalSelectedId, setInternalSelectedId] = React.useState<string | null>(
    defaultSelectedId,
  )
  const selectedId = selectedIdProp ?? internalSelectedId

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
      {items.map((item, index) => {
        const isSelected = item.id === selectedId
        return (
        <span key={item.id} className="group/dock-item relative flex flex-col items-center">
          <button
            type="button"
            aria-label={item.label}
            aria-current={isSelected ? "true" : undefined}
            onMouseEnter={() => setHovered(index)}
            onFocus={() => setHovered(index)}
            onBlur={() => setHovered(null)}
            onClick={() => {
              if (selectedIdProp === undefined) setInternalSelectedId(item.id)
              onSelect?.(item.id)
            }}
            className={cn(
              "flex size-11 items-center justify-center rounded-xl bg-muted text-foreground outline-none transition-[transform,background-color] duration-200 ease-[var(--ease-smooth)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-accent active:scale-[0.95] motion-reduce:transition-none motion-reduce:active:scale-100 [&_svg]:size-5",
              isSelected && "bg-accent",
            )}
            style={{ transform: `scale(${scaleFor(index)})` }}
          >
            {item.icon}
          </button>
          <span
            aria-hidden
            className={cn(
              "mt-1 size-1.5 rounded-full transition-[background-color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              isSelected ? "scale-100 bg-brand" : "scale-50 bg-transparent",
            )}
          />
          <span
            aria-hidden
            className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2"
          >
            <span className="block font-dotmatrix text-xs whitespace-nowrap text-primary-foreground bg-primary rounded-md px-2 py-1 shadow-[var(--shadow-surface)] opacity-0 transition-opacity duration-[var(--duration-micro)] ease-[var(--ease-snappy)] group-hover/dock-item:opacity-100 group-hover/dock-item:s02-pop-in group-focus-within/dock-item:opacity-100 group-focus-within/dock-item:s02-pop-in">
              {item.label}
            </span>
          </span>
        </span>
        )
      })}
    </div>
  )
}

export { Dock }
export type { DockItem }
