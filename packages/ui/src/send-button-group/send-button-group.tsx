import * as React from "react"
import { ArrowUp, CaretDown, Clock } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Spinner } from "../spinner/spinner"
import { sendButtonGroupVariants, type SendButtonGroupVariantProps } from "./send-button-group.variants"
import type { SendButtonGroupProps } from "./send-button-group.types"

/*
 * SendButtonGroup — primary send action plus a split chevron menu
 * (send now / schedule). The menu is a small local state machine:
 * chevron toggles it, Escape closes it, choosing an item fires its
 * callback and closes.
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
      className={cn(sendButtonGroupVariants({ variant, size }), className)}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false)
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
          className="rounded-r-none"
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
          onClick={() => setOpen((value) => !value)}
          className="-ml-px w-7 rounded-l-none px-0"
        >
          <CaretDown aria-hidden className={cn("transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none", open && "rotate-180")} />
        </Button>
      </div>

      {open ? (
        <div
          role="menu"
          aria-label="Send options"
          className="s02-menu-in absolute right-0 bottom-full z-50 mb-1.5 min-w-44 rounded-lg border border-border/35 bg-popover p-1 shadow-[var(--shadow-surface)] motion-reduce:animate-none"
        >
          <button
            type="button"
            role="menuitem"
            disabled={disabled}
            onClick={() => choose("send")}
            className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm font-normal text-muted-foreground outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-accent/80 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 motion-reduce:transition-none"
          >
            <ArrowUp size={16} weight="light" aria-hidden />
            {sendNowLabel}
          </button>
          <button
            type="button"
            role="menuitem"
            disabled={disabled}
            onClick={() => choose("schedule")}
            className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm font-normal text-muted-foreground outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-accent/80 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 motion-reduce:transition-none"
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
