import type * as React from "react"

export type PresencePhase = "entering" | "entered" | "exiting" | "exited"

export interface PresenceProps {
  /** Whether the child is present. */
  present: boolean
  /**
   * A single element (className/style/data-presence-state are merged onto it)
   * or a render function receiving the current phase.
   */
  children: React.ReactNode | ((phase: PresencePhase) => React.ReactNode)
  /** Animate on first mount. @default true */
  initial?: boolean
  /** Enter/exit tween duration in ms. @default 200 */
  duration?: number
  /** Exit duration in ms; defaults to `duration`. */
  exitDuration?: number
  /** Keep the subtree mounted (hidden) after exit instead of unmounting. @default false */
  keepMounted?: boolean
  onEnterComplete?: () => void
  onExitComplete?: () => void
}
