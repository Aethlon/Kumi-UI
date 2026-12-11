import * as React from "react"
import { PlusIcon as Plus } from "@kumi/icons"

import { AttachmentTray } from "@kumi/ui/attachment-tray"
import { Button } from "@kumi/ui/button"

const POOL = [
  { id: "1", name: "reference.png", meta: "1.2 MB" },
  { id: "2", name: "brief.md", meta: "8 KB" },
  { id: "3", name: "tokens.json", meta: "12 KB" },
  { id: "4", name: "session-notes.pdf", meta: "340 KB" },
]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function AttachmentTrayDemo() {
  const [items, setItems] = React.useState([POOL[0], POOL[1]])
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const next = POOL.find((item) => !items.some((current) => current.id === item.id))

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      setItems((current) => {
        const missing = POOL.find((item) => !current.some((entry) => entry.id === item.id))
        return missing ? [...current, missing] : current.slice(1)
      })
    }, 2800)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  return (
    <div
      className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
    >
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
            No attachments · add one below.
          </p>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          size="sm"
          variant="secondary"
          disabled={!next}
          onClick={() => next && setItems((current) => [...current, next])}
          className="min-h-11 gap-1.5 sm:min-h-8"
        >
          <Plus size={14} weight="light" />
          Attach file
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => setItems(items.length ? [] : [POOL[0], POOL[1]])}
          className="min-h-11 text-muted-foreground sm:min-h-8"
        >
          {items.length ? "Clear all" : "Reset"}
        </Button>
        <span className="ml-auto font-dotmatrix text-[0.7rem] text-muted-foreground uppercase">
          {items.length}/{POOL.length}
        </span>
      </div>
      <p className="px-1 text-xs font-normal text-muted-foreground">
        Chips enter with a fade-and-lift and leave after a 180ms eased exit. Hold a
        chip (or swipe it left) to reveal remove; a short swipe snaps back.
      </p>
    </div>
  )
}
