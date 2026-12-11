import type * as React from "react"

export interface UserMenuUser {
  name: string
  email: string
  role?: string
  imageSrc?: string
  initials?: string
}

export interface UserMenuItem {
  id: string
  label: string
  shortcut?: string
  icon?: React.ReactNode
  destructive?: boolean
  disabled?: boolean
}

export interface UserMenuProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  user: UserMenuUser
  items?: UserMenuItem[]
  showSignOut?: boolean
  align?: "start" | "center" | "end"
  /** Controlled menu open state. Omit for uncontrolled behavior. */
  open?: boolean
  /** Fired when the menu open state changes. Pair with `open` to control it. */
  onOpenChange?: (open: boolean) => void
  onSelect?: (id: string, item: UserMenuItem) => void
  onSignOut?: () => void
}
