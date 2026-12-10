import type * as React from "react"

import type { WorkerStatusValue } from "../worker-status/worker-status.variants"

export type { WorkerStatusValue }

export interface SupervisorApproval {
  id: string
  /** Approval request title, e.g. "Deploy preview to staging". */
  title: string
  /** Worker or person who raised the request. */
  requester?: string
  /** One-line dotmatrix detail such as scope or cost. */
  detail?: string
}

export interface SupervisorWorker {
  id: string
  name: string
  status?: WorkerStatusValue
  task?: string
}

export interface SupervisorPanelProps extends React.HTMLAttributes<HTMLElement> {
  /** Panel heading. Defaults to "Supervisor". */
  title?: string
  subtitle?: string
  /** Workers under oversight, rendered as compact rows when given. */
  workers?: SupervisorWorker[]
  /** Pending approvals awaiting a decision. */
  approvals?: SupervisorApproval[]
  onApprove?: (approval: SupervisorApproval) => void
  onReject?: (approval: SupervisorApproval) => void
  onSelectWorker?: (worker: SupervisorWorker) => void
  /** Fired by the "Review all" footer action when approvals are pending. */
  onReviewApprovals?: () => void
  children?: React.ReactNode
}
