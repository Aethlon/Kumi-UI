import type * as React from "react"

export interface KebabMenuItem {
  id: string
  label: string
  icon?: React.ReactNode
  shortcut?: string
  destructive?: boolean
  disabled?: boolean
}

export interface KebabMenuProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Menu entries. Defaults to Edit / Share / Archive / Delete. */
  items?: KebabMenuItem[]
  /** Accessible name of the icon trigger. Defaults to "Open item menu". */
  ariaLabel?: string
  align?: "start" | "center" | "end"
  onSelect?: (id: string, item: KebabMenuItem) => void
}
