import type * as React from "react"

export interface MoreMenuItem {
  id: string
  label: string
  icon?: React.ReactNode
  shortcut?: string
  destructive?: boolean
  disabled?: boolean
}

export interface MoreMenuProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Overflow actions. Defaults to Rename / Share / Download / Archive / Remove. */
  items?: MoreMenuItem[]
  triggerLabel?: string
  ariaLabel?: string
  align?: "start" | "center" | "end"
  onSelect?: (id: string, item: MoreMenuItem) => void
}
