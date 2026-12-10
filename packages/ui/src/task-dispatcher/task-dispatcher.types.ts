import type * as React from "react"

export interface TaskDispatcherProps extends Omit<React.HTMLAttributes<HTMLElement>, "onResize"> {
  title?: string
  /** Controlled queue depth. Omit both callbacks and depth for built-in state. */
  queueDepth?: number
  defaultQueueDepth?: number
  /** Controlled worker capacity (concurrency). */
  capacity?: number
  defaultCapacity?: number
  runningCount?: number
  paused?: boolean
  defaultPaused?: boolean
  onPausedChange?: (paused: boolean) => void
  onCapacityChange?: (capacity: number) => void
  /** Fired when "Dispatch next" is pressed. */
  onDispatch?: () => void
  /** Label for the primary dispatch button. */
  dispatchLabel?: string
}
