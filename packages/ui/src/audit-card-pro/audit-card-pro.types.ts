import type * as React from "react"

export type AuditStatus = "recorded" | "verified" | "flagged"

export interface AuditActor {
  name: string
  initials?: string
  role?: string
  avatarSrc?: string
}

export interface AuditCardProProps extends React.HTMLAttributes<HTMLDivElement> {
  actor: AuditActor
  action: string
  target?: string
  timestamp: string
  hash: string
  status?: AuditStatus
  location?: string
  defaultVerified?: boolean
  onVerifyChange?: (verified: boolean) => void
}
