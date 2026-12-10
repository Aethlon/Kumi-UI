import type * as React from "react"

export interface HoverPanelMeta {
  label: string
  value: string
}

export interface HoverPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  triggerLabel?: string
  title?: string
  description?: string
  avatarLabel?: string
  meta?: HoverPanelMeta[]
  actionLabel?: string
  onAction?: () => void
  align?: "start" | "center" | "end"
  side?: "top" | "right" | "bottom" | "left"
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  children?: React.ReactNode
}
