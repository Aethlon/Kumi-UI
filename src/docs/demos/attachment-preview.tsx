import { useState } from "react"

import {
  AttachmentPreview,
  type PreviewAttachment,
} from "@/components/ui/attachment-preview"

const SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='400'%3E%3Crect width='640' height='400' fill='%23121214'/%3E%3Ccircle cx='320' cy='200' r='90' fill='none' stroke='%232dd4bf' stroke-width='2'/%3E%3Ccircle cx='320' cy='200' r='6' fill='%232dd4bf'/%3E%3C/svg%3E"

export default function AttachmentPreviewDemo() {
  const [items, setItems] = useState<PreviewAttachment[]>([
    { name: "relay-diagram.png", src: SVG, meta: "640×400 · 18 KB" },
    { name: "session-notes.md", meta: "8 KB" },
  ])

  return (
    <div className="flex flex-wrap gap-3">
      {items.map((attachment) => (
        <AttachmentPreview
          key={attachment.name}
          attachment={attachment}
          onRemove={() =>
            setItems((current) =>
              current.filter((item) => item.name !== attachment.name),
            )
          }
        />
      ))}
      {items.length === 0 ? (
        <p className="text-sm font-normal text-muted-foreground">
          All attachments removed.
        </p>
      ) : null}
    </div>
  )
}
