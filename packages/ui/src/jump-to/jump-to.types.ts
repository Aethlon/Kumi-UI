import type * as React from "react"

export interface JumpToItem {
  id: string
  label: string
  href?: string
  disabled?: boolean
}

export interface JumpToProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect" | "defaultValue"> {
  items: JumpToItem[]
  label?: string
  description?: string
  value?: string
  defaultValue?: string
  placeholder?: string
  align?: "start" | "center" | "end"
  disabled?: boolean
  onJump?: (item: JumpToItem) => void
  onValueChange?: (id: string, item: JumpToItem) => void
}
