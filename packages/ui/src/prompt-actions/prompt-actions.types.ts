import type * as React from "react"

export interface PromptActionsProps {
  /** Send handler (run the prompt). */
  onSubmit?: () => void
  /** Stop handler; the button swaps to stop while `streaming`. */
  onStop?: () => void
  streaming?: boolean
  /** When false, send is disabled (e.g. empty prompt). Stop stays enabled. */
  canSend?: boolean
  disabled?: boolean
  /** Attach button handler. Renders only when provided. */
  onAttach?: () => void
  attachLabel?: string
  /** Context controls (mode selector, tools, …) rendered at the row start. */
  children?: React.ReactNode
  /** Controls rendered just before the send/stop button. */
  trailingActions?: React.ReactNode
  className?: string
}
