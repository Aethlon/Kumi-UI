import * as React from "react"
import { Plus } from "@phosphor-icons/react"

import { AttachmentTray } from "@kumi/ui/attachment-tray"
import { Button } from "@kumi/ui/button"

const POOL = [
  { id: "1", name: "reference.png", meta: "1.2 MB" },
  { id: "2", name: "brief.md", meta: "8 KB" },
  { id: "3", name: "tokens.json", meta: "12 KB" },
  { id: "4", name: "session-notes.pdf", meta: "340 KB" },
]

export default function AttachmentTrayDemo() {
  const [items, setItems] = React.useState([POOL[0], POOL[1]])
  const next = POOL.find((item) => !items.some((current) => current.id === item.id))

  return (
    <div className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-4">
      <div className="min-h-9 rounded-xl bg-card p-2.5 shadow-[var(--shadow-surface)]">
        {items.length > 0 ? (
          <AttachmentTray
            attachments={items}
            onRemove={(id) =>
              setItems((current) => current.filter((item) => item.id !== id))
            }
          />
        ) : (
          <p className="px-1 py-1 text-xs font-normal text-muted-foreground">
            No attachments — add one below.
          </p>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          size="sm"
          variant="secondary"
          disabled={!next}
          onClick={() => next && setItems((current) => [...current, next])}
          className="gap-1.5"
        >
          <Plus size={14} weight="light" />
          Attach file
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => setItems(items.length ? [] : [POOL[0], POOL[1]])}
          className="text-muted-foreground"
        >
          {items.length ? "Clear all" : "Reset"}
        </Button>
        <span className="ml-auto font-dotmatrix text-[0.7rem] text-muted-foreground uppercase">
          {items.length}/{POOL.length}
        </span>
      </div>
      <p className="px-1 text-xs font-normal text-muted-foreground">
        Chips enter with a fade-and-lift and leave after a 180ms eased exit, so
        the row never snaps while it reflows.
      </p>
    </div>
  )
}
