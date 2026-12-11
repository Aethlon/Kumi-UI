import * as React from "react"
import { ArrowDownIcon as ArrowDown, CrosshairIcon as Crosshair } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { jumpToMessageVariants, type JumpToMessageVariantProps } from "./jump-to-message.variants"
import type { JumpToMessageProps } from "./jump-to-message.types"

function JumpToMessage({
  targets = [],
  label = "Jump to message",
  emptyLabel = "No messages to jump to.",
  onJump,
  variant,
  size,
  className,
  children,
  ...props
}: JumpToMessageProps & JumpToMessageVariantProps) {
  const [open, setOpen] = React.useState(false)
  // Presence: the menu (and its backdrop) stay mounted through the exit
  // tween with data-closed, then unmount once the menu-out duration passes.
  const [visible, setVisible] = React.useState(false)
  const closeTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const triggerRef = React.useRef<HTMLButtonElement>(null)
  const rootRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (open) {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current)
        closeTimerRef.current = null
      }
      setVisible(true)
      return
    }
    if (!visible) return
    closeTimerRef.current = setTimeout(() => setVisible(false), 200)
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    }
  }, [open, visible])

  React.useEffect(
    () => () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    },
    [],
  )

  function jump(target: (typeof targets)[number]) {
    setOpen(false)
    onJump?.(target)
    triggerRef.current?.focus()
  }

  return (
    <div
      ref={rootRef}
      data-slot="jump-to-message"
      className={cn("relative inline-flex", className)}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false)
          triggerRef.current?.focus()
        }
      }}
      {...props}
    >
      <Button
        ref={triggerRef}
        type="button"
        variant={variant === "quiet" ? "ghost" : "secondary"}
        size={size === "sm" ? "sm" : "default"}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" && !open) {
            event.preventDefault()
            setOpen(true)
            window.setTimeout(() => {
              rootRef.current
                ?.querySelector<HTMLElement>('[data-slot="jump-to-message-item"]')
                ?.focus()
            }, 0)
          }
        }}
        className="min-h-11 gap-1.5 sm:min-h-8"
      >
        <Crosshair size={16} weight="light" aria-hidden data-icon="inline-start" />
        {label}
        <ArrowDown
          size={14}
          weight="light"
          aria-hidden
          className={cn(
            "text-muted-foreground transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            open && "rotate-180",
          )}
        />
      </Button>

      {open || visible ? (
        <>
          <button
            type="button"
            aria-hidden
            tabIndex={-1}
            data-slot="jump-to-message-backdrop"
            data-open={open || undefined}
            data-closed={!open || undefined}
            className="fixed inset-0 z-0 cursor-default bg-transparent data-open:s02-overlay-in data-closed:s02-overlay-out motion-reduce:animate-none"
            onClick={() => setOpen(false)}
          />
          <div
            role="menu"
            aria-label={label}
            data-slot="jump-to-message-menu"
            data-open={open || undefined}
            data-closed={!open || undefined}
            aria-hidden={!open || undefined}
            inert={!open}
            onKeyDown={(event) => {
              if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return
              const items = Array.from(
                event.currentTarget.querySelectorAll<HTMLElement>('[data-slot="jump-to-message-item"]'),
              )
              if (items.length === 0) return
              event.preventDefault()
              const current = items.indexOf(document.activeElement as HTMLElement)
              const next =
                event.key === "Home"
                  ? items[0]
                  : event.key === "End"
                    ? items[items.length - 1]
                    : event.key === "ArrowDown"
                      ? items[(Math.max(current, -1) + 1) % items.length]
                      : items[(Math.max(current, 0) - 1 + items.length) % items.length]
              next?.focus()
            }}
            className={cn(
              jumpToMessageVariants({ variant, size }),
              "origin-top-left data-open:s02-menu-in data-closed:s02-menu-out motion-reduce:animate-none",
            )}
          >
            {targets.length === 0 ? (
              <p className="px-2.5 py-3 text-sm font-normal text-muted-foreground">{emptyLabel}</p>
            ) : (
              targets.map((target) => (
                <button
                  key={target.id}
                  type="button"
                  role="menuitem"
                  data-slot="jump-to-message-item"
                  onClick={() => jump(target)}
                  className="flex min-h-11 w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm font-normal text-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent hover:text-foreground focus-visible:bg-accent focus-visible:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 data-highlighted:bg-accent data-highlighted:text-foreground data-highlighted:translate-x-0.5 motion-reduce:transition-none sm:min-h-0"
                >
                  <span className="min-w-0 flex-1 truncate">{target.label}</span>
                  {target.meta ? (
                    <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                      {target.meta}
                    </span>
                  ) : null}
                </button>
              ))
            )}
          </div>
        </>
      ) : null}

      {children}
    </div>
  )
}

export { JumpToMessage }
