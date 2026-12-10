import type * as React from "react"

export type PreviewPanelKind = "link" | "file" | "image" | "folder"

export interface PreviewPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  kind?: PreviewPanelKind
  title?: string
  url?: string
  description?: string
  sizeLabel?: string
  modifiedLabel?: string
  triggerLabel?: string
  align?: "start" | "center" | "end"
  side?: "top" | "right" | "bottom" | "left"
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  onOpen?: () => void
  onDownload?: () => void
}
