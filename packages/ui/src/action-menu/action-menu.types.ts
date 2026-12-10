import type * as React from "react"

export interface ActionMenuItem {
  id: string
  label: string
  icon?: React.ReactNode
  shortcut?: string
  destructive?: boolean
  disabled?: boolean
}

export interface ActionMenuProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Row actions. Defaults to Edit / Duplicate / Archive / Delete. */
  items?: ActionMenuItem[]
  /** Visible trigger text. Defaults to "Actions". */
  triggerLabel?: string
  /** Accessible name of the icon trigger. Defaults to "Open actions menu". */
  ariaLabel?: string
  /** Menu alignment. Defaults to "end" (rows usually anchor to the right edge). */
  align?: "start" | "center" | "end"
  onSelect?: (id: string, item: ActionMenuItem) => void
}
