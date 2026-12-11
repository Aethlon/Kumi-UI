import * as React from "react"

import { FileIcon } from "../file-icon/file-icon"
import { XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

interface EditorTab {
  id: string
  label: string
  dirty?: boolean
}

function EditorTabs({
  tabs,
  activeId,
  defaultActiveId,
  onChange,
  onClose,
  className,
}: {
  tabs: EditorTab[]
  activeId?: string
  defaultActiveId?: string
  onChange?: (id: string) => void
  onClose?: (id: string) => void
  className?: string
}) {
  const [internal, setInternal] = React.useState(defaultActiveId ?? tabs[0]?.id)
  const current = activeId ?? internal
  const listRef = React.useRef<HTMLDivElement>(null)

  function selectTab(id: string) {
    if (activeId === undefined) setInternal(id)
    onChange?.(id)
  }

  function onKeyDown(event: React.KeyboardEvent) {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return
    const buttons = Array.from(
      listRef.current?.querySelectorAll<HTMLElement>("[data-tab-id]") ?? [],
    )
    if (buttons.length === 0) return
    const activeIndex = buttons.findIndex(
      (button) => button.dataset.tabId === current,
    )
    let nextIndex = activeIndex
    if (event.key === "ArrowRight") nextIndex = (activeIndex + 1) % buttons.length
    else if (event.key === "ArrowLeft")
      nextIndex = (activeIndex - 1 + buttons.length) % buttons.length
    else if (event.key === "Home") nextIndex = 0
    else if (event.key === "End") nextIndex = buttons.length - 1
    const nextId = buttons[nextIndex]?.dataset.tabId
    if (!nextId || nextIndex === activeIndex) return
    event.preventDefault()
    selectTab(nextId)
    buttons[nextIndex]?.focus()
  }

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label="Open files"
      data-slot="editor-tabs"
      onKeyDown={onKeyDown}
      className={cn("flex w-full items-center gap-1 overflow-x-auto overscroll-x-contain", className)}
    >
      {tabs.map((tab) => {
        const active = tab.id === current
        return (
          <span
            key={tab.id}
            className={cn(
              "group inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm outline-none transition-[background-color,color,box-shadow] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none sm:min-h-9",
              active
                ? "bg-card font-normal text-foreground shadow-[var(--shadow-surface)]"
                : "font-normal text-muted-foreground hover:bg-muted/60 hover:text-foreground focus-within:bg-muted/60 focus-within:text-foreground",
            )}
          >
            <button
              type="button"
              role="tab"
              aria-selected={active}
              data-tab-id={tab.id}
              onClick={() => selectTab(tab.id)}
              className="inline-flex min-h-11 min-w-0 items-center gap-2 rounded outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-95 sm:min-h-9"
            >
              <FileIcon filename={tab.label} />
              <span className="max-w-36 truncate">{tab.label}</span>
              {tab.dirty ? <span className="sr-only">unsaved changes</span> : null}
            </button>
            {tab.dirty ? (
              <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-brand transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none" title="Unsaved changes" />
            ) : null}
            {onClose ? (
              <button
                type="button"
                aria-label={`Close ${tab.label}`}
                onClick={() => onClose(tab.id)}
                className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded outline-none transition-[opacity,background-color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-accent hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-95 sm:min-h-6 sm:min-w-6 sm:opacity-0 sm:group-hover:opacity-70 sm:group-focus-within:opacity-70 sm:focus-visible:opacity-100"
              >
                <XIcon className="size-3" />
              </button>
            ) : null}
          </span>
        )
      })}
    </div>
  )
}

export { EditorTabs }
export type { EditorTab }
