export type PlanProgressTone = "neutral" | "running" | "done" | "blocked"

export interface PlanProgressProps {
  title?: string
  /** Completed steps. Clamped to `0..total` for display. */
  done: number
  /** Total steps. `0` renders as 0%. */
  total: number
  /** Label of the step currently in flight, shown under the bar. */
  currentStep?: string
  /** Overrides the derived tone word (e.g. "Paused"). */
  statusLabel?: string
  tone?: PlanProgressTone
  className?: string
}
