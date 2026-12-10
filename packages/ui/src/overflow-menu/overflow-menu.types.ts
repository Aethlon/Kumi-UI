import type * as React from "react"

export interface OverflowMenuItem {
  id: string
  label: string
  icon?: React.ReactNode
  shortcut?: string
  destructive?: boolean
  disabled?: boolean
}

export interface OverflowMenuProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  items?: OverflowMenuItem[]
  ariaLabel?: string
  align?: "start" | "center" | "end"
  side?: "top" | "right" | "bottom" | "left"
  onSelect?: (id: string, item: OverflowMenuItem) => void
}
