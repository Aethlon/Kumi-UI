import type * as React from "react"

export type DeployStatus =
  | "pending"
  | "deploying"
  | "live"
  | "failed"
  | "rolling-back"
  | "rolled-back"

export interface DeployCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  /** Card heading, e.g. the service name. Defaults to "Deploy". */
  title?: string
  /** Environment badge label, e.g. "Production". */
  environment: string
  /** Target service or cluster, shown in the meta line. */
  target?: string
  /** Deployed version or image tag, shown in dotmatrix. */
  version?: string
  /** Region, shown in dotmatrix. */
  region?: string
  /** Deploy status. */
  status: DeployStatus
  /** Deploy progress, 0-100. Only shown while deploying. */
  progress?: number
  /** When the deploy finished, dotmatrix label, e.g. "08:42". */
  deployedAt?: string
  /** Called once a rollback is confirmed. */
  onRollback?: () => void
  /** Rollback button label. Defaults to "Roll back". */
  rollbackLabel?: string
  /** Disables rollback controls. */
  disabled?: boolean
  /** Footer content under the meta rows. */
  children?: React.ReactNode
}
