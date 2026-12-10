import type * as React from "react"

export interface PopoverPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  triggerLabel?: string
  title?: string
  description?: string
  footer?: React.ReactNode
  align?: "start" | "center" | "end"
  side?: "top" | "right" | "bottom" | "left"
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  children?: React.ReactNode
}
