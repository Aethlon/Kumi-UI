import * as React from "react"
import { PlusIcon as Plus } from "@kumi/icons"

import { cn } from "@kumi/utils"

interface FloatingActionButtonAction {
  id: string
  label: string
  icon: React.ReactNode
  onClick?: () => void
}

/*
 * FloatingActionButton — fixed bottom-right FAB that fans out into a
 * labelled action stack. Click toggles the stack; hovering or focusing
 * the group also reveals it. Escape closes. Actions stay out of the
 * tab order while collapsed, and fan-out transitions collapse under
 * the global prefers-reduced-motion rules.
 */
function FloatingActionButton({
  actions,
  label = "Quick actions",
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  className,
}: {
  actions: FloatingActionButtonAction[]
  label?: string
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  className?: string
}) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const [hovered, setHovered] = React.useState(false)
  const open = openProp ?? internalOpen
  const actionsId = `${React.useId().replace(/[^a-zA-Z0-9_-]/g, "")}-fab-actions`

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (openProp === undefined) setInternalOpen(next)
      onOpenChange?.(next)
    },
    [openProp, onOpenChange],
  )

  React.useEffect(() => {
    if (!open) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [open, setOpen])

  const revealed = open || hovered

  return (
    <div
      data-slot="floating-action-button"
      data-open={open || undefined}
      className={cn(
        "group/fab fixed right-6 bottom-[max(1.5rem,env(safe-area-inset-bottom))] z-50 flex flex-col items-end gap-3",
        className,
      )}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false)
      }}
    >
      <div
        id={actionsId}
        aria-hidden={!revealed}
        data-state={revealed ? "open" : "closed"}
        className="flex flex-col-reverse items-end gap-2.5"
      >
        {actions.map((action, index) => (
          <div
            key={action.id}
            className={cn(
              "flex items-center gap-2 transition-[opacity,transform] duration-[var(--duration-menu)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
              revealed
                ? "translate-y-0 opacity-100"
                : "pointer-events-none translate-y-2 opacity-0",
            )}
            style={{ transitionDelay: `${index * 45}ms` }}
          >
            <span
              aria-hidden="true"
              className={cn(
                "rounded-md bg-popover px-2 py-1 text-xs font-normal whitespace-nowrap text-popover-foreground shadow-[var(--shadow-surface)] transition-opacity duration-[var(--duration-micro)] ease-[var(--ease-snappy)]",
                revealed ? "opacity-100" : "opacity-0",
              )}
            >
              {action.label}
            </span>
            <button
              type="button"
              aria-label={action.label}
              tabIndex={revealed ? 0 : -1}
              onClick={() => {
                action.onClick?.()
                setOpen(false)
              }}
              className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground shadow-[var(--shadow-surface)] transition-[transform,background-color,color] duration-200 ease-[var(--ease-snappy)] outline-none hover:scale-[1.04] motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:active:scale-100 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.97]"
            >
              {action.icon}
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        aria-label={open ? `Close ${label}` : label}
        aria-expanded={open}
        aria-controls={actionsId}
        onClick={() => setOpen(!open)}
        className="flex size-14 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[var(--shadow-modal)] transition-[transform,background-color] duration-200 ease-[var(--ease-snappy)] outline-none hover:scale-[1.03] motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:active:scale-100 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.97]"
      >
        <Plus
          size={24}
          weight="light"
          aria-hidden="true"
          className={cn(
            "transition-transform duration-[var(--duration-menu)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
            open && "rotate-45",
          )}
        />
      </button>
    </div>
  )
}

export { FloatingActionButton }
export type { FloatingActionButtonAction }
