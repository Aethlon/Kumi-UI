import type { TaskState, TaskStep } from "../task-checklist/task-checklist"

export type PlanViewStatus = "running" | "done" | "pending" | "blocked" | "failed"

export interface PlanViewStep extends TaskStep {
  id: string
}

export interface PlanViewProps {
  title?: string
  /** Telemetry record id shown in dotmatrix type, e.g. "#P-1042". */
  planId?: string
  subtitle?: string
  status?: PlanViewStatus
  steps: PlanViewStep[]
  /** Footer telemetry line, e.g. "ETA 09:41 · 2 agents". */
  meta?: string
  /** Makes done/pending steps toggleable (controlled by the caller). */
  onStepToggle?: (id: string, done: boolean) => void
  className?: string
}

export type { TaskState }
