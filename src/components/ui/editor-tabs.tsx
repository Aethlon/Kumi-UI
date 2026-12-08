import * as React from "react"

import { FileIcon } from "@/components/ui/file-icon"
import { XIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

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

  return (
    <div
      role="tablist"
      aria-label="Open files"
      data-slot="editor-tabs"
      className={cn("flex w-full items-center gap-1 overflow-x-auto", className)}
    >
      {tabs.map((tab) => {
        const active = tab.id === current
        return (
          <span
            key={tab.id}
            className={cn(
              "group inline-flex shrink-0 items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm outline-none transition-colors duration-200 ease-[var(--ease-snappy)]",
              active
                ? "bg-card font-normal text-foreground shadow-[var(--shadow-surface)]"
                : "font-normal text-muted-foreground hover:bg-muted/60 hover:text-foreground",
            )}
          >
            <button
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                if (activeId === undefined) setInternal(tab.id)
                onChange?.(tab.id)
              }}
              className="inline-flex min-w-0 items-center gap-2 rounded outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
            >
              <FileIcon filename={tab.label} />
              <span className="max-w-36 truncate">{tab.label}</span>
            </button>
            {tab.dirty ? (
              <span aria-hidden className="size-1.5 rounded-full bg-brand" title="Unsaved changes" />
            ) : null}
            {onClose ? (
              <button
                type="button"
                aria-label={`Close ${tab.label}`}
                onClick={() => onClose(tab.id)}
                className="inline-flex shrink-0 items-center justify-center rounded p-0.5 opacity-0 outline-none transition-opacity duration-200 ease-[var(--ease-snappy)] group-hover:opacity-70 hover:opacity-100 focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:opacity-100"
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
