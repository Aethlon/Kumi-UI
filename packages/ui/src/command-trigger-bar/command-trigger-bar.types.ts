import type * as React from "react"

export interface CommandTriggerBarProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  placeholder?: string
  shortcut?: React.ReactNode
  badge?: string
  onOpen?: () => void
}
