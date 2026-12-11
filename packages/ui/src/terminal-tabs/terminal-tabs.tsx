import * as React from "react"
import { PlusIcon as Plus, XIcon as X } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { terminalTabsVariants, type TerminalTabsVariantProps } from "./terminal-tabs.variants"
import type { TerminalTabsProps, TerminalTabStatus } from "./terminal-tabs.types"

const STATUS_DOT: Record<TerminalTabStatus, string> = {
  running: "s02-breathe bg-rx-emerald",
  idle: "bg-muted-foreground/50",
  error: "bg-rx-rose",
}

/*
 * TerminalTabs — session tab strip for a multi-shell terminal window.
 * Arrow keys move selection and focus (roving tabindex, role="tablist");
 * the strip scrolls horizontally inside its own box on narrow screens.
 */
function TerminalTabs({
  tabs,
  activeId,
  defaultActiveId,
  onTabChange,
  onClose,
  onAdd,
  addLabel = "Add terminal",
  variant,
  size,
  className,
  ...props
}: TerminalTabsProps & TerminalTabsVariantProps) {
  const [internal, setInternal] = React.useState<string | undefined>(defaultActiveId ?? tabs[0]?.id)
  const current = activeId ?? internal

  function select(id: string) {
    if (activeId === undefined) setInternal(id)
    onTabChange?.(id)
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return
    const index = tabs.findIndex((tab) => tab.id === current)
    if (index < 0) return
    event.preventDefault()
    const step = event.key === "ArrowRight" ? 1 : -1
    const next = tabs[(index + step + tabs.length) % tabs.length]
    if (!next) return
    select(next.id)
    const root = event.currentTarget
    root.querySelector<HTMLElement>('[data-tab-id="' + next.id + '"]')?.focus()
  }

  return (
    <div
      data-slot="terminal-tabs"
      role="tablist"
      aria-label="Terminal sessions"
      onKeyDown={handleKeyDown}
      className={cn(terminalTabsVariants({ variant, size }), "overscroll-contain", className)}
      {...props}
    >
      {tabs.map((tab) => {
        const selected = tab.id === current
        const closable = onClose !== undefined && tab.closable !== false
        return (
          <div
            key={tab.id}
            data-active={selected || undefined}
            className={cn(
              "inline-flex shrink-0 items-center gap-0.5 rounded-lg transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              selected
                ? "bg-accent text-foreground shadow-[var(--shadow-surface)]"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            <button
              type="button"
              role="tab"
              id={"terminal-tab-" + tab.id}
              data-tab-id={tab.id}
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(tab.id)}
              className="inline-flex min-h-11 max-w-44 items-center gap-1.5 rounded-lg py-1.5 pr-1.5 pl-2.5 font-normal whitespace-nowrap transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none"
            >
              {tab.status ? (
                <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full", STATUS_DOT[tab.status])} />
              ) : null}
              <span className="truncate">{tab.label}</span>
              {tab.meta ? (
                <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground">{tab.meta}</span>
              ) : null}
            </button>
            {closable ? (
              <button
                type="button"
                data-slot="terminal-tabs-close"
                aria-label={"Close " + tab.label}
                onClick={(event) => {
                  event.stopPropagation()
                  onClose(tab.id)
                }}
                className="mr-1 inline-flex size-5 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-95 pointer-coarse:min-h-11 pointer-coarse:min-w-11 motion-reduce:transition-none"
              >
                <X aria-hidden size={11} weight="light" />
              </button>
            ) : null}
          </div>
        )
      })}
      {onAdd ? (
        <button
          type="button"
          aria-label={addLabel}
          onClick={onAdd}
          className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] pointer-coarse:min-h-11 pointer-coarse:min-w-11 motion-reduce:transition-none"
        >
          <Plus aria-hidden size={14} weight="light" />
        </button>
      ) : null}
    </div>
  )
}

export { TerminalTabs }
