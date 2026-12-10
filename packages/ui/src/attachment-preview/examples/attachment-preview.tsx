import * as React from "react"

import {
  AttachmentPreview,
  type PreviewAttachment,
} from "@kumi/ui/attachment-preview"
import { Button } from "@kumi/ui/button"

const SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='400'%3E%3Crect width='640' height='400' fill='%23141416'/%3E%3Ccircle cx='320' cy='200' r='90' fill='none' stroke='%232dd4bf' stroke-width='2'/%3E%3Ccircle cx='320' cy='200' r='6' fill='%232dd4bf'/%3E%3Cpath d='M60 340h520' stroke='%232f2f37' stroke-width='1'/%3E%3C/svg%3E"

const INITIAL: PreviewAttachment[] = [
  { name: "relay-diagram.png", src: SVG, meta: "640×400 · 18 KB" },
  { name: "session-notes.md", meta: "8 KB" },
]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function AttachmentPreviewDemo() {
  const [items, setItems] = React.useState<PreviewAttachment[]>(INITIAL)
  const [added, setAdded] = React.useState(0)
  const [highlight, setHighlight] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion() || items.length === 0) return
    const timer = window.setInterval(() => {
      setHighlight((current) => (current + 1) % Math.max(items.length, 1))
    }, 2800)
    return () => window.clearInterval(timer)
  }, [paused, stopped, items.length])

  function restore() {
    setStopped(true)
    setItems((current) => {
      const missing = INITIAL.find(
        (item) => !current.some((existing) => existing.name === item.name)
      )
      return missing ? [...current, missing] : initialCopy()
    })
    setAdded((value) => value + 1)
  }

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
      <div className="flex min-w-0 flex-col gap-2">
        {items.map((attachment, index) => (
          <AttachmentPreview
            key={`${attachment.name}-${added}`}
            attachment={attachment}
            className={index === highlight % Math.max(items.length, 1) ? "ring-2 ring-ring/50" : undefined}
            onRemove={() =>
              setItems((current) =>
                current.filter((item) => item.name !== attachment.name)
              )
            }
          />
        ))}
        {items.length === 0 ? (
          <p className="rounded-lg bg-muted/40 px-3 py-4 text-sm font-normal text-muted-foreground">
            All attachments removed.
          </p>
        ) : null}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" variant="secondary" onClick={restore} className="min-h-11 sm:min-h-8">
          Restore attachment
        </Button>
        <span className="font-dotmatrix text-[0.7rem] text-muted-foreground uppercase">
          {items.length} attached
        </span>
      </div>
      <p className="px-1 text-xs font-normal text-muted-foreground">
        The image opens in a dialog; hold a card to reveal its remove action (the
        Remove button is a full 44px touch target, Esc cancels the reveal).
      </p>
    </div>
  )
}

function initialCopy() {
  return INITIAL.map((item) => ({ ...item }))
}
