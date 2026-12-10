import type * as React from "react"

import type { WorkerStatusValue } from "../worker-status/worker-status.variants"

export type { WorkerStatusValue }

export interface WorkerRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Worker display name (entity name — always regular weight). */
  name: string
  /** Short role line shown beside the name, e.g. "Repository analysis". */
  role?: string
  /** Current task label rendered as dotmatrix meta under the name. */
  task?: string
  /** Run state for the shared dot-plus-label indicator. */
  status?: WorkerStatusValue
  /** 0–100 task progress. Renders a hairline progress track when set. */
  progress?: number
  /** Trailing dotmatrix meta (elapsed, step count). Sits opposite the task. */
  meta?: React.ReactNode
  /** Marks the row as the active selection. */
  selected?: boolean
  /** When given, the row renders as a real button and fires on click. */
  onSelect?: (name: string) => void
  /** Disables the row button (only applies when `onSelect` is given). */
  disabled?: boolean
}
