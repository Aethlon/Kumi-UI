import type * as React from "react"

export interface WorkspacePanelMember {
  id: string
  name: string
  role: string
  initials?: string
}

export interface WorkspacePanelProps extends React.HTMLAttributes<HTMLElement> {
  name: string
  slug?: string
  plan?: string
  members?: WorkspacePanelMember[]
  projects?: number
  storageUsed?: string
  storageTotal?: string
  onInvite?: () => void
  onOpenMember?: (member: WorkspacePanelMember) => void
}
