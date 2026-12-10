import type * as React from "react"

export interface AccountMenuItem {
  id: string
  label: string
  icon?: React.ReactNode
  shortcut?: string
  destructive?: boolean
  disabled?: boolean
}

export interface AccountMenuProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  items?: AccountMenuItem[]
  label?: string
  align?: "start" | "center" | "end"
  onSelect?: (id: string, item: AccountMenuItem) => void
  onSignOut?: () => void
}
