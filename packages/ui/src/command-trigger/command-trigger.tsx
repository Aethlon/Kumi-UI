import * as React from "react"

import { CommandDialog } from "../command/command"
import { Kbd } from "../kbd/kbd"
import { SearchIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

/*
 * CommandTrigger — a search-field-looking button that opens a
 * CommandDialog. Uncontrolled by default: it owns its open state
 * and listens for ⌘K / Ctrl+K (listener removed on unmount).
 * Pass open + onOpenChange to control it externally instead.
 */
function CommandTrigger({
  placeholder = "Search…",
  children,
  className,
  open: openProp,
  onOpenChange,
}: {
  placeholder?: string
  children: React.ReactNode
  className?: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  const [internalOpen, setInternalOpen] = React.useState(false)
  const controlled = openProp !== undefined
  const open = controlled ? openProp : internalOpen

  const setOpen = React.useCallback(
    (next: boolean | ((prev: boolean) => boolean)) => {
      const value = typeof next === "function" ? next(open) : next
      if (!controlled) setInternalOpen(value)
      onOpenChange?.(value)
    },
    [controlled, onOpenChange, open],
  )

  React.useEffect(() => {
    if (controlled) return
    function onKeyDown(event: KeyboardEvent) {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault()
        setInternalOpen((prev) => !prev)
      }
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [controlled])

  const isMac =
    typeof navigator !== "undefined" &&
    /Mac|iPhone|iPad|iPod/.test(navigator.platform)

  return (
    <>
      <button
        type="button"
        data-slot="command-trigger"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label="Open command palette"
        onClick={() => setOpen(true)}
        className={cn(
          "flex min-h-11 w-full items-center gap-2 rounded-lg bg-muted px-2.5 text-sm font-normal text-muted-foreground shadow-[var(--shadow-surface)] transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent/60 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100",
          className,
        )}
      >
        <SearchIcon className="size-4 shrink-0" aria-hidden />
        <span className="min-w-0 flex-1 truncate text-left">{placeholder}</span>
        <Kbd aria-hidden>{isMac ? "⌘K" : "Ctrl K"}</Kbd>
      </button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        {children}
      </CommandDialog>
    </>
  )
}

export { CommandTrigger }
