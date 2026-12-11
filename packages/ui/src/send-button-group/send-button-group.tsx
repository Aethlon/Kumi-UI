import * as React from "react"
import {
  ArrowUpIcon as ArrowUp,
  ChevronDownIcon as CaretDown,
  ClockIcon as Clock,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Spinner } from "../spinner/spinner"
import { sendButtonGroupVariants, type SendButtonGroupVariantProps } from "./send-button-group.variants"
import type { SendButtonGroupProps } from "./send-button-group.types"

/*
 * SendButtonGroup — primary send action plus a split chevron menu
 * (send now / schedule). The menu is a small local state machine:
 * chevron toggles it, Escape closes it, choosing an item fires its
 * callback and closes. Once opened it stays mounted (inert while
 * closed) so the staged exit animation can finish.
 */
function SendButtonGroup({
  label = "Send",
  sendNowLabel = "Send now",
  scheduleLabel = "Schedule for later",
  disabled = false,
  loading = false,
  onSend,
  onSchedule,
  variant,
  size,
  className,
  ...props
}: SendButtonGroupProps & SendButtonGroupVariantProps) {
  const [open, setOpen] = React.useState(false)
  const [mounted, setMounted] = React.useState(false)
  const [openCount, setOpenCount] = React.useState(0)
  const rootRef = React.useRef<HTMLDivElement | null>(null)
  const isDisabled = disabled || loading

  React.useEffect(() => {
    if (!open) return
    function onDocumentPointerDown(event: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener("pointerdown", onDocumentPointerDown)
    return () => document.removeEventListener("pointerdown", onDocumentPointerDown)
  }, [open])

  function openMenu() {
    setMounted(true)
    setOpenCount((count) => count + 1)
    setOpen(true)
  }

  function choose(action: "send" | "schedule") {
    setOpen(false)
    if (action === "send") onSend?.()
    else onSchedule?.()
  }

  return (
    <div
      ref={rootRef}
      data-slot="send-button-group"
      data-open={open || undefined}
      data-closed={!open || undefined}
      className={cn(sendButtonGroupVariants({ variant, size }), className)}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false)
        if (open && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
          const items = Array.from(
            rootRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]:not([disabled])') ?? [],
          )
          if (items.length === 0) return
          event.preventDefault()
          const index = items.indexOf(document.activeElement as HTMLElement)
          const next =
            event.key === "ArrowDown"
              ? (index + 1) % items.length
              : (index - 1 + items.length) % items.length
          items[next]?.focus()
        }
      }}
      {...props}
    >
      <div className="inline-flex items-stretch">
        <Button
          type="button"
          size={size === "sm" ? "sm" : "default"}
          disabled={isDisabled}
          aria-disabled={isDisabled || undefined}
          aria-label={`${label} message`}
          onClick={() => onSend?.()}
          className="rounded-r-none max-sm:min-h-11"
        >
          {loading ? <Spinner className="size-3.5" /> : <ArrowUp data-icon="inline-start" aria-hidden />}
          {label}
        </Button>
        <Button
          type="button"
          variant="default"
          size={size === "sm" ? "sm" : "default"}
          disabled={isDisabled}
          aria-disabled={isDisabled || undefined}
          aria-label="More send options"
          aria-haspopup="menu"
          aria-expanded={open}
          onClick={() => (open ? setOpen(false) : openMenu())}
          className="-ml-px w-7 rounded-l-none px-0 max-sm:min-h-11 max-sm:w-11"
        >
          <CaretDown aria-hidden className={cn("transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none", open && "rotate-180")} />
        </Button>
      </div>

      {mounted ? (
        <div
          key={openCount}
          role="menu"
          aria-label="Send options"
          aria-hidden={!open}
          inert={!open}
          data-open={open || undefined}
          data-closed={!open || undefined}
          className={cn(
            "s02-list-in absolute right-0 bottom-full z-50 mb-1.5 min-w-44 max-w-[calc(100vw-1.5rem)] origin-bottom-right overflow-y-auto overscroll-contain rounded-lg border border-border/35 bg-popover p-1 shadow-[var(--shadow-surface)]",
            "data-open:s02-menu-in data-closed:s02-menu-out motion-reduce:animate-none",
            !open && "pointer-events-none",
          )}
        >
          <button
            type="button"
            role="menuitem"
            disabled={disabled}
            onClick={() => choose("send")}
            className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm font-normal text-muted-foreground outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-accent/80 hover:text-foreground focus-visible:bg-accent focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none max-sm:min-h-11"
          >
            <ArrowUp size={16} weight="light" aria-hidden />
            {sendNowLabel}
          </button>
          <button
            type="button"
            role="menuitem"
            disabled={disabled}
            onClick={() => choose("schedule")}
            className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm font-normal text-muted-foreground outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-accent/80 hover:text-foreground focus-visible:bg-accent focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none max-sm:min-h-11"
          >
            <Clock size={16} weight="light" aria-hidden />
            {scheduleLabel}
          </button>
        </div>
      ) : null}
    </div>
  )
}

export { SendButtonGroup }
