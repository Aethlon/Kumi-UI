import type * as React from "react"

import type { WorkerStatusValue } from "../worker-status/worker-status.variants"

export type { WorkerStatusValue }

export interface WorkerPanelTask {
  /** Task title shown as the current-work heading. */
  title: string
  /** One-line detail (file, ticket, or step summary). */
  detail?: string
  /** 0–100 completion. Renders the Progress track when set. */
  progress?: number
  /** Dotmatrix elapsed label, e.g. "03:12". */
  elapsed?: string
}

export interface WorkerPanelMetric {
  label: string
  value: React.ReactNode
  detail?: string
}

export interface WorkerPanelWorker {
  /** Display name; also seeds the deterministic AgentMark sigil. */
  name: string
  role?: string
  status?: WorkerStatusValue
  task?: WorkerPanelTask
  metrics?: WorkerPanelMetric[]
  capabilities?: string[]
}

export interface WorkerPanelProps extends Omit<React.HTMLAttributes<HTMLElement>, "onPause"> {
  worker: WorkerPanelWorker
  /** Controlled paused state. When paused the status reads "Paused". */
  paused?: boolean
  defaultPaused?: boolean
  onPausedChange?: (paused: boolean) => void
  /** Fired by the "View task" action when a current task exists. */
  onViewTask?: (task: WorkerPanelTask) => void
  /** Fired by the "Assign task" action in the no-task empty state. */
  onAssignTask?: (worker: WorkerPanelWorker) => void
  /** Extra actions rendered beside Pause/Resume. */
  children?: React.ReactNode
}
