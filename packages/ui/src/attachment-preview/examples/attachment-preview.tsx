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

export default function AttachmentPreviewDemo() {
  const [items, setItems] = React.useState<PreviewAttachment[]>(INITIAL)
  const [added, setAdded] = React.useState(0)

  function restore() {
    setItems((current) => {
      const missing = INITIAL.find(
        (item) => !current.some((existing) => existing.name === item.name)
      )
      return missing ? [...current, missing] : initialCopy()
    })
    setAdded((value) => value + 1)
  }

  return (
    <div className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-4">
      <div className="flex min-w-0 flex-col gap-2">
        {items.map((attachment) => (
          <AttachmentPreview
            key={`${attachment.name}-${added}`}
            attachment={attachment}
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
        <Button size="sm" variant="secondary" onClick={restore}>
          Restore attachment
        </Button>
        <span className="font-dotmatrix text-[0.7rem] text-muted-foreground uppercase">
          {items.length} attached
        </span>
      </div>
      <p className="px-1 text-xs font-normal text-muted-foreground">
        The image opens in a dialog; the remove control is a full 36px touch
        target on mobile.
      </p>
    </div>
  )
}

function initialCopy() {
  return INITIAL.map((item) => ({ ...item }))
}
