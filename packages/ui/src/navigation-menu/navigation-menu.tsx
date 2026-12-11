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

const PANEL_EXIT_MS = 200

function NavigationMenu({
  items,
  className,
  openIndex: controlledOpenIndex,
  defaultOpenIndex = null,
  onOpenIndexChange,
}: {
  items: NavigationMenuItem[]
  className?: string
  /** Controlled index of the open panel, or `null` when every panel is closed. */
  openIndex?: number | null
  /** Initial open panel when uncontrolled. */
  defaultOpenIndex?: number | null
  /** Called with the next open index (`null` when closing). */
  onOpenIndexChange?: (index: number | null) => void
}) {
  const navRef = React.useRef<HTMLElement>(null)
  const [internalOpenIndex, setInternalOpenIndex] = React.useState<number | null>(defaultOpenIndex)
  const openIndex = controlledOpenIndex ?? internalOpenIndex
  const [renderedIndex, setRenderedIndex] = React.useState<number | null>(openIndex)
  const [panelOpen, setPanelOpen] = React.useState(openIndex !== null)
  const renderedIndexRef = React.useRef(renderedIndex)

  React.useEffect(() => {
    renderedIndexRef.current = renderedIndex
  }, [renderedIndex])
  const panelId = React.useId()

  const setOpen = React.useCallback(
    (next: number | null) => {
      if (controlledOpenIndex === undefined) setInternalOpenIndex(next)
      onOpenIndexChange?.(next)
    },
    [controlledOpenIndex, onOpenIndexChange],
  )

  // Presence: keep the panel mounted through its exit tween, then unmount.
  React.useEffect(() => {
    if (openIndex !== null && items[openIndex]) {
      setRenderedIndex(openIndex)
      setPanelOpen(true)
      return
    }
    setPanelOpen(false)
    if (renderedIndexRef.current === null) return
    const timer = window.setTimeout(() => setRenderedIndex(null), PANEL_EXIT_MS)
    return () => window.clearTimeout(timer)
  }, [openIndex, items])

  // Outside press closes the panel (overlay contract); Escape/focus-out below.
  React.useEffect(() => {
    if (openIndex === null) return
    function onPointerDown(event: PointerEvent) {
      const target = event.target as Node | null
      if (target && navRef.current && !navRef.current.contains(target)) setOpen(null)
    }
    document.addEventListener("pointerdown", onPointerDown)
    return () => document.removeEventListener("pointerdown", onPointerDown)
  }, [openIndex, setOpen])

  const renderedItem = renderedIndex !== null ? items[renderedIndex] : undefined

  return (
    <nav
      ref={navRef}
      data-slot="navigation-menu"
      aria-label="Site"
      className={cn("relative flex w-fit max-w-full items-center gap-1", className)}
      onMouseLeave={() => setOpen(null)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(null)
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(null)
      }}
    >
      {items.map((item, index) => (
        <button
          key={item.label}
          type="button"
          id={`${panelId}-trigger-${index}`}
          aria-expanded={openIndex === index}
          aria-haspopup="true"
          aria-controls={panelId}
          onMouseEnter={() => setOpen(index)}
          onFocus={() => setOpen(index)}
          onClick={() => setOpen(openIndex === index ? null : index)}
          className={cn(
            "inline-flex min-h-11 touch-manipulation items-center gap-1.5 rounded-lg px-3 py-2 text-sm outline-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none sm:min-h-9",
            openIndex === index
              ? "bg-muted font-normal text-foreground"
              : "font-normal text-muted-foreground hover:text-foreground active:bg-accent/70",
          )}
        >
          {item.label}
          <ChevronDownIcon
            aria-hidden="true"
            className={cn(
              "size-3.5 transition-transform duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
              openIndex === index && "rotate-180",
            )}
          />
        </button>
      ))}
      {renderedItem ? (
        <div
          id={panelId}
          data-slot="navigation-menu-panel"
          data-open={panelOpen || undefined}
          data-closed={!panelOpen || undefined}
          aria-labelledby={`${panelId}-trigger-${renderedIndex}`}
          inert={!panelOpen || undefined}
          className="absolute top-full left-0 z-50 mt-2 w-[30rem] max-w-[calc(100vw-1.5rem)] rounded-2xl bg-popover p-2 shadow-[var(--shadow-modal)] data-closed:s02-menu-out data-open:s02-menu-in"
          onMouseEnter={() => renderedIndex !== null && setOpen(renderedIndex)}
        >
          <div className="s02-list-in grid grid-cols-2 gap-1">
            {renderedItem.links.map((link) => (
              <a
                key={link.label}
                href={link.href ?? "#"}
                className="flex min-h-11 flex-col gap-0.5 rounded-xl px-3 py-2.5 outline-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-accent motion-reduce:transition-none"
              >
                <span className="text-sm font-normal text-foreground">{link.label}</span>
                {link.description ? (
                  <span className="text-xs font-normal text-muted-foreground">
                    {link.description}
                  </span>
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
