import type * as React from "react"

export interface WorkspaceSwitcherWorkspace {
  id: string
  name: string
  plan?: string
  initials?: string
}

export interface WorkspaceSwitcherProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect" | "defaultValue"> {
  workspaces: WorkspaceSwitcherWorkspace[]
  value?: string
  defaultValue?: string
  align?: "start" | "center" | "end"
  disableCreate?: boolean
  onValueChange?: (id: string, workspace: WorkspaceSwitcherWorkspace) => void
  onCreate?: () => void
  onInvite?: () => void
}
