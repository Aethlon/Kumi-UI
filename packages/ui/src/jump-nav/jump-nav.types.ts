import type * as React from "react"

export interface JumpNavItem {
  id: string
  label: string
  href?: string
  shortcut?: string
  disabled?: boolean
}

export interface JumpNavProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect" | "defaultValue"> {
  items: JumpNavItem[]
  value?: string
  defaultValue?: string
  placeholder?: string
  align?: "start" | "center" | "end"
  onJump?: (item: JumpNavItem) => void
  onValueChange?: (id: string, item: JumpNavItem) => void
}
