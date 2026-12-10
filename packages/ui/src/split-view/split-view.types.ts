import type * as React from "react"

export interface SplitViewProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onResize"> {
  /** First (start/top) pane. */
  first: React.ReactNode
  /** Second (end/bottom) pane. */
  second: React.ReactNode
  /** Controlled first-pane size as a percentage (0-100). */
  ratio?: number
  /** Uncontrolled initial percentage. @default 50 */
  defaultRatio?: number
  onRatioChange?: (ratio: number) => void
  /** Min first-pane percentage. @default 10 */
  min?: number
  /** Max first-pane percentage. @default 90 */
  max?: number
  /** Disable dragging and keyboard resizing. @default false */
  disabled?: boolean
  /** Accessible name for the separator. @default "Resize panes" */
  separatorLabel?: string
}
